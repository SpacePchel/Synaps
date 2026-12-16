import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { createAvatarUploadUrl } from "../utils/s3.js";

const avatarSchema = z.object({
  filename: z.string().min(1),
  contentType: z.string().min(1)
});

export const uploadRoutes: FastifyPluginAsync = async (app) => {
  app.post("/uploads/avatar", { preHandler: app.authenticate }, async (request: any) => {
    const body = avatarSchema.parse(request.body);
    const { uploadUrl, publicUrl, key } = await createAvatarUploadUrl(
      request.user.userId,
      body.filename,
      body.contentType
    );

    return { uploadUrl, publicUrl, key };
  });
};
