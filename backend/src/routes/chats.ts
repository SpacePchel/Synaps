import { FastifyPluginAsync } from "fastify";
import { z } from "zod";

const sendMessageSchema = z.object({
  text: z.string().min(1)
});

export const chatRoutes: FastifyPluginAsync = async (app) => {
  app.get("/chats", { preHandler: app.authenticate }, async (request: any) => {
    const userId = request.user.userId;

    const chats = await app.prisma.chat.findMany({
      where: { OR: [{ userAId: userId }, { userBId: userId }] },
      include: {
        messages: { orderBy: { createdAt: "desc" }, take: 1 },
        userA: true,
        userB: true
      },
      orderBy: { updatedAt: "desc" }
    });

    return {
      chats: chats.map(c => {
        const other = c.userAId === userId ? c.userB : c.userA;
        const last = c.messages[0];
        return {
          id: c.id,
          user: { id: other.id, nickname: other.nickname, avatarUrl: other.avatarUrl },
          lastMessage: last?.text || "",
          lastMessageTime: last?.createdAt || null
        };
      })
    };
  });

  app.post("/chats/:userId", { preHandler: app.authenticate }, async (request: any, reply) => {
    const userId = request.user.userId;
    const targetId = request.params.userId as string;

    if (userId === targetId) return reply.badRequest("Cannot chat with yourself");

    const target = await app.prisma.user.findUnique({ where: { id: targetId } });
    if (!target) return reply.notFound("User not found");

    const [userAId, userBId] = [userId, targetId].sort();

    let chat = await app.prisma.chat.findUnique({ where: { userAId_userBId: { userAId, userBId } } });
    if (!chat) {
      chat = await app.prisma.chat.create({ data: { userAId, userBId } });
    }

    return { chatId: chat.id };
  });

  app.get("/chats/:chatId/messages", { preHandler: app.authenticate }, async (request: any, reply) => {
    const chat = await app.prisma.chat.findUnique({
      where: { id: request.params.chatId },
      include: { messages: { orderBy: { createdAt: "asc" } } }
    });

    if (!chat) return reply.notFound();

    const userId = request.user.userId;
    if (chat.userAId !== userId && chat.userBId !== userId) return reply.forbidden();

    return { messages: chat.messages };
  });

  app.post("/chats/:chatId/messages", { preHandler: app.authenticate }, async (request: any, reply) => {
    const body = sendMessageSchema.parse(request.body);

    const chat = await app.prisma.chat.findUnique({ where: { id: request.params.chatId } });
    if (!chat) return reply.notFound();

    const userId = request.user.userId;
    if (chat.userAId !== userId && chat.userBId !== userId) return reply.forbidden();

    const message = await app.prisma.message.create({
      data: {
        chatId: chat.id,
        senderId: userId,
        text: body.text
      }
    });

    return { message };
  });
};
