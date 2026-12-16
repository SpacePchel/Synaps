import { FastifyPluginAsync } from "fastify";
import { z } from "zod";

const createEventSchema = z.object({
  title: z.string().min(2),
  date: z.string(),
  time: z.string().optional(),
  location: z.string().optional(),
  description: z.string().optional(),
  discipline: z.string().optional()
});

export const eventRoutes: FastifyPluginAsync = async (app) => {
  app.get("/events", async () => {
    const events = await app.prisma.event.findMany({
      orderBy: { date: "asc" },
      include: { organizer: { select: { id: true, nickname: true, avatarUrl: true } } }
    });

    return { events };
  });

  app.post("/events", { preHandler: app.authenticate }, async (request: any) => {
    const body = createEventSchema.parse(request.body);

    const event = await app.prisma.event.create({
      data: {
        title: body.title,
        date: new Date(body.date),
        time: body.time,
        location: body.location,
        description: body.description,
        discipline: body.discipline,
        organizerId: request.user.userId
      }
    });

    return { event };
  });

  app.post("/events/:id/join", { preHandler: app.authenticate }, async (request: any, reply) => {
    const event = await app.prisma.event.findUnique({ where: { id: request.params.id } });
    if (!event) return reply.notFound();

    const userId = request.user.userId;

    const existing = await app.prisma.eventAttendee.findUnique({
      where: { eventId_userId: { eventId: event.id, userId } }
    });

    if (existing) {
      await app.prisma.eventAttendee.delete({ where: { id: existing.id } });
      await app.prisma.event.update({
        where: { id: event.id },
        data: { attendeesCount: { decrement: 1 } }
      });
      return { joined: false };
    }

    await app.prisma.eventAttendee.create({
      data: { eventId: event.id, userId }
    });
    await app.prisma.event.update({
      where: { id: event.id },
      data: { attendeesCount: { increment: 1 } }
    });

    return { joined: true };
  });
};
