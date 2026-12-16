import Fastify from "fastify";
import cors from "@fastify/cors";
import sensible from "@fastify/sensible";
import jwt from "@fastify/jwt";
import { PrismaClient } from "@prisma/client";
import { assertConfig, config } from "./config.js";
import { authRoutes } from "./routes/auth.js";
import { userRoutes } from "./routes/users.js";
import { chatRoutes } from "./routes/chats.js";
import { eventRoutes } from "./routes/events.js";
import { uploadRoutes } from "./routes/uploads.js";

assertConfig();

const prisma = new PrismaClient();
const app = Fastify({ logger: true });

app.register(cors, { origin: true });
app.register(sensible);
app.register(jwt, { secret: config.jwtSecret });

app.decorate("authenticate", async (request: any, reply: any) => {
  try {
    await request.jwtVerify();
  } catch (err) {
    reply.unauthorized();
  }
});

app.decorate("prisma", prisma);

app.get("/health", async () => ({ ok: true }));

app.register(authRoutes, { prefix: "/auth" });
app.register(userRoutes);
app.register(chatRoutes);
app.register(eventRoutes);
app.register(uploadRoutes);

const start = async () => {
  try {
    await app.listen({ port: config.port, host: process.env.HOST || "127.0.0.1" });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
