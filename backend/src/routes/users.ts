import { FastifyPluginAsync } from "fastify";
import { z } from "zod";

const updateMeSchema = z.object({
  nickname: z.string().min(3).optional(),
  avatarUrl: z.string().url().optional()
});

const updateProfileSchema = z.object({
  name: z.string().optional(),
  gender: z.string().optional(),
  birthDate: z.string().optional(),
  city: z.string().optional(),
  discipline: z.string().optional(),
  specialization: z.string().optional(),
  degree: z.string().optional(),
  title: z.string().optional(),
  bio: z.string().optional()
});

const publicProfile = {
  id: true, nickname: true, avatarUrl: true,
  profile: {
    select: {
      name: true, city: true, discipline: true, specialization: true,
      degree: true, title: true, bio: true
    }
  }
} as const;

export const userRoutes: FastifyPluginAsync = async (app) => {
  app.get("/me", { preHandler: app.authenticate }, async (request: any) => {
    const user = await app.prisma.user.findUnique({
      where: { id: request.user.userId },
      select: { ...publicProfile, email: true, phone: true, profile: true }
    });

    return { user };
  });

  app.put("/me", { preHandler: app.authenticate }, async (request: any, reply) => {
    const body = updateMeSchema.parse(request.body);

    if (body.nickname) {
      const exists = await app.prisma.user.findFirst({
        where: { nickname: body.nickname, NOT: { id: request.user.userId } }
      });
      if (exists) return reply.badRequest("Nickname already taken");
    }

    const user = await app.prisma.user.update({
      select: { id: true, nickname: true, avatarUrl: true },
      where: { id: request.user.userId },
      data: {
        nickname: body.nickname,
        avatarUrl: body.avatarUrl
      }
    });

    return { user };
  });

  app.put("/me/profile", { preHandler: app.authenticate }, async (request: any) => {
    const body = updateProfileSchema.parse(request.body);

    const data: any = { ...body };
    if (body.birthDate) {
      data.birthDate = new Date(body.birthDate);
    }

    const profile = await app.prisma.userProfile.upsert({
      where: { userId: request.user.userId },
      update: data,
      create: { userId: request.user.userId, ...data }
    });

    return { profile };
  });

  app.get("/users", async (request: any) => {
    const { q, discipline } = request.query || {};
    const where: any = {};

    if (q) {
      where.OR = [
        { nickname: { contains: q, mode: "insensitive" } },
        { profile: { is: { name: { contains: q, mode: "insensitive" } } } },
        { profile: { is: { discipline: { contains: q, mode: "insensitive" } } } }
      ];
    }

    if (discipline) {
      where.profile = { is: { discipline } };
    }

    const users = await app.prisma.user.findMany({
      where,
      select: publicProfile
    });

    return { users };
  });

  app.get("/users/:id", async (request: any, reply) => {
    const user = await app.prisma.user.findUnique({
      where: { id: request.params.id },
      select: publicProfile
    });

    if (!user) return reply.notFound();
    return { user };
  });

  app.get("/likes", { preHandler: app.authenticate }, async (request: any) => {
    const likes = await app.prisma.like.findMany({
      where: { userId: request.user.userId }
    });

    return { likedUserIds: likes.map(l => l.targetUserId) };
  });

  app.post("/likes/:targetUserId", { preHandler: app.authenticate }, async (request: any) => {
    const targetUserId = request.params.targetUserId as string;

    const existing = await app.prisma.like.findUnique({
      where: { userId_targetUserId: { userId: request.user.userId, targetUserId } }
    });

    if (existing) {
      await app.prisma.like.delete({ where: { id: existing.id } });
      return { liked: false };
    }

    await app.prisma.like.create({
      data: { userId: request.user.userId, targetUserId }
    });

    return { liked: true };
  });
};
