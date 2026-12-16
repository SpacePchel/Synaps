"""Start a disposable localhost database and run the compiled API against it."""
import json
import os
from pathlib import Path
import secrets
import socket
import subprocess as sp
import tempfile
import time
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import build_opener, ProxyHandler, Request

ROOT = Path(__file__).resolve().parents[1]
PG = Path(os.environ.get("PG_BIN", ""))
LOCAL = "127.0.0.1"
client = build_opener(ProxyHandler({}))


def port():
    with socket.socket() as sock:
        sock.bind((LOCAL, 0))
        return sock.getsockname()[1]


def exercise(base):
    def call(path, token=None, body=None, method=None):
        data = json.dumps(body).encode() if body is not None else None
        headers = {"Content-Type": "application/json"}
        if token:
            headers["Authorization"] = "Bearer " + token
        with client.open(Request(base + path, data, headers, method=method), timeout=5) as res:
            obj = json.load(res)
        assert "passwordHash" not in json.dumps(obj)
        return obj

    password = secrets.token_hex(18)
    people = []
    for name in ("Maria", "Alex"):
        email = name.lower() + "@example.test"
        entry = call("/auth/register", body={
            "email": email, "nickname": name, "password": password, "phone": "demo-" + name
        })
        signed_in = call("/auth/login", body={"emailOrPhone": email, "password": password})
        assert entry["user"]["id"] == signed_in["user"]["id"]
        people.append((entry["user"]["id"], signed_in["token"]))
    (a, first), (b, second) = people
    call("/me/profile", first, {"name": "Мария", "discipline": "Биология",
         "specialization": "Генетика"}, "PUT")
    results = call("/users?" + urlencode({"discipline": "Биология"}))["users"]
    assert [row["id"] for row in results] == [a]
    assert not {"email", "phone"} & results[0].keys()
    assert results[0]["profile"]["specialization"] == "Генетика"
    detail = call("/users/" + a)["user"]
    assert detail == results[0] and "birthDate" not in detail["profile"]
    assert call("/me", first)["user"]["id"] == a
    print("OK   registration, sign-in, profile, discipline search")
    ticket = call("/uploads/avatar", first, {"filename": "avatar.png", "contentType": "image/png"})
    url = urlsplit(ticket["uploadUrl"])
    assert url.hostname == LOCAL and url.port == 1
    assert ticket["key"].startswith(f"avatars/{a}/") and ticket["key"].endswith(".png")
    query = parse_qs(url.query)
    assert query["X-Amz-Expires"] == ["300"] and query["X-Amz-Signature"][0]
    print("OK   local avatar URL signing only (no upload)")
    assert call("/likes/" + a, second, {})["liked"]
    assert call("/likes", second)["likedUserIds"] == [a]
    cid = call("/chats/" + a, second, {})["chatId"]
    assert call("/chats/" + b, first, {})["chatId"] == cid
    route = "/chats/" + cid + "/messages"
    for token, text in [(second, "Можно обсудить статью?"), (first, "Да, присылайте тезисы.")]:
        call(route, token, {"text": text})
    messages = call(route, second)["messages"]
    assert [row["senderId"] for row in messages] == [b, a]
    assert call("/chats", first)["chats"][0]["lastMessage"] == messages[-1]["text"]
    print("OK   favorites, one shared conversation, two messages")
    event = call("/events", first, {"title": "Семинар", "date": "2027-01-21"})["event"]
    join = "/events/" + event["id"] + "/join"
    assert call(join, second, {})["joined"]
    listing = call("/events")["events"][0]
    assert not {"email", "phone"} & listing["organizer"].keys()
    assert listing["attendeesCount"] == 1
    assert not call(join, second, {})["joined"]
    assert call("/events")["events"][0]["attendeesCount"] == 0
    print("OK   event, RSVP and cancellation")


def run():
    with tempfile.TemporaryDirectory(prefix="cinaps-test-") as workdir:
        cwd = Path(workdir)
        data = cwd / "postgres"
        keyfile = cwd / "password"
        password = secrets.token_hex(24)
        keyfile.write_text(password, encoding="ascii")
        pg_port = port()
        sp.run([PG / "initdb", "-D", data, "-U", "demo", "-A", "scram-sha-256",
                "--pwfile", keyfile, "-E", "UTF8", "--locale=C"], check=True, stdout=sp.DEVNULL)
        control = [PG / "pg_ctl", "-D", data, "-w"]
        sp.run([*control, "start", "-l", cwd / "server.log", "-o",
                f"-h {LOCAL} -p {pg_port}"], check=True)
        try:
            api_port = port()
            env = dict(os.environ, PORT=str(api_port), HOST=LOCAL, JWT_SECRET=secrets.token_hex(32),
                       DATABASE_URL=f"postgresql://demo:{password}@{LOCAL}:{pg_port}/postgres",
                       S3_ENDPOINT="http://127.0.0.1:1", S3_PUBLIC_BASE_URL="http://127.0.0.1:1",
                       S3_REGION="demo", S3_BUCKET="demo", S3_ACCESS_KEY_ID="demo", S3_SECRET_ACCESS_KEY="demo")
            sp.run(["node", "node_modules/prisma/build/index.js", "db", "push", "--skip-generate"],
                   cwd=ROOT, env=env, check=True)
            server = sp.Popen(["node", "dist/index.js"], cwd=ROOT, env=env, stdout=sp.DEVNULL)
            try:
                base = f"http://{LOCAL}:{api_port}"
                for _ in range(100):
                    if server.poll() is not None:
                        raise RuntimeError("API stopped during startup")
                    try:
                        with client.open(base + "/health", timeout=1) as res:
                            assert json.load(res)["ok"]
                        break
                    except OSError:
                        time.sleep(0.1)
                else:
                    raise RuntimeError("API startup timed out")
                exercise(base)
            finally:
                server.terminate()
                server.wait(timeout=10)
        finally:
            sp.run([*control, "stop", "-m", "fast"], check=True)


if __name__ == "__main__":
    run()
