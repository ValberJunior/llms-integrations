import Fastify from "fastify";
import { OpenRouterService } from "./openrouterService.ts";

export const createServer = (routerService: OpenRouterService) => {
  const app = Fastify({
    //  logger: true,
  });

  app.post(
    "/chat",
    {
      schema: {
        body: {
          type: "object",
          required: ["question"],
          properties: {
            question: { type: "string", minLength: 5 },
          },
        },
      },
    },
    async (request, reply) => {
      try {
        const { question } = request.body as { question: string };
        const answer = await routerService.generate(question);
        return reply.send(answer);
      } catch (error) {
        console.error("Error processing request:", error);
        reply.status(500).send({ error: "Internal Server Error" });
      }
    },
  );

  return app;
};
