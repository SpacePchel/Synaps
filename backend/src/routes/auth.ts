import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { hashPassword, verifyPassword } from "../utils/password.js";

const registerSchema = z.object({
  email: z.string().email(),
  phone: z.string().min(5),
  password: z.string().min(6),
  nickname: z.string().min(3)
});

const loginSchema = z.object({
  emailOrPhone: z.string().min(3),
  password: z.string().min(6)
});

export const authRoutes: FastifyPluginAsync = async (app) => {
  app.post("/register", async (request, reply) => {
    const body = registerSchema.parse(request.body);

    const existing = await app.prisma.user.findFirst({
      where: {
        OR: [
          { email: body.email },
          { phone: body.phone },
          { nickname: body.nickname }
        ]
      }
    });

    if (existing) {
      return reply.badRequest("User with same email/phone/nickname already exists");
    }

    const passwordHash = await hashPassword(body.password);

    const user = await app.prisma.user.create({
      data: {
        email: body.email,
        phone: body.phone,
        nickname: body.nickname,
        passwordHash
      }
    });

    const token = app.jwt.sign({ userId: user.id });

    return {
      token,
      user: {
        id: user.id,
        nickname: user.nickname,
        avatarUrl: user.avatarUrl
      }
    };
  });

  app.post("/login", async (request, reply) => {
    const body = loginSchema.parse(request.body);

    const user = await app.prisma.user.findFirst({
      where: {
        OR: [
          { email: body.emailOrPhone },
          { phone: body.emailOrPhone }
        ]
      }
    });

    if (!user) {
      return reply.unauthorized("Invalid credentials");
    }

    const ok = await verifyPassword(body.password, user.passwordHash);
    if (!ok) {
      return reply.unauthorized("Invalid credentials");
    }

    const token = app.jwt.sign({ userId: user.id });

    return {
      token,
      user: {
        id: user.id,
        nickname: user.nickname,
        avatarUrl: user.avatarUrl
      }
    };
  });
};
