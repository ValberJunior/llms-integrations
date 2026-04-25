import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "child_process";
import { config, type ModelConfig } from "../src/config.ts";
import {
  type LLMResponse,
  OpenRouterService,
} from "../src/openrouterService.ts";
import { createServer } from "../src/server.ts";

/**
 * Se não houver uma variável de ambiente OPENROUTER_API_KEY definida
 * o processo será encerrado com um erro, garantindo que a chave de API seja fornecida antes de iniciar o servidor.
 */
console.assert(
  process.env.OPENROUTER_API_KEY,
  "OPENROUTER_API_KEY is not set in the environment variables",
);

test.todo("routes to cheapest model by default", async () => {
  const customConfig = {
    ...config,
    provider: {
      ...config.provider,
      sort: {
        ...config.provider.sort,
        by: "price",
      },
    },
  };

  const routerService = new OpenRouterService(customConfig as ModelConfig);
  const app = createServer(routerService);

  /**
   * O inject é usado para fazer testes de integração
   */
  const response = await app.inject({
    method: "POST",
    url: "/chat",
    body: {
      question: "What's rate limiting?",
    },
  });

  assert.equal(response.statusCode, 200);
  const answer = response.json() as LLMResponse;
  assert.equal(answer.model, "inclusionai/ling-2.6-1t-20260423:free");
});

test.todo("routes to highest throughput model by default", async () => {
  const customConfig = {
    ...config,
    maxTokens: 1000,
    provider: {
      ...config.provider,
      sort: {
        ...config.provider.sort,
        by: "throughput",
      },
    },
  };

  const routerService = new OpenRouterService(customConfig as ModelConfig);
  const app = createServer(routerService);

  const response = await app.inject({
    method: "POST",
    url: "/chat",
    body: {
      question: "What's rate limiting?",
    },
  });

  assert.equal(response.statusCode, 200);
  const answer = response.json() as LLMResponse;
  console.log("Answer model:", answer.model);
  assert.equal(answer.model, "nvidia/nemotron-3-nano-30b-a3b:free");
});
