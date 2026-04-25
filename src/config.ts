/**
 * Se não houver uma variável de ambiente OPENROUTER_API_KEY definida
 * o processo será encerrado com um erro, garantindo que a chave de API seja fornecida antes de iniciar o servidor.
 */
console.assert(
  process.env.OPENROUTER_API_KEY,
  "OPENROUTER_API_KEY is not set in the environment variables",
);

export type ModelConfig = {
  apiKey: string;
  httpReferer: string;
  xTitle: string;
  port: number;
  models: string[];
  temperature?: number;
  maxTokens?: number;
  systemPrompt: string;
  /**
   * Dentro do provider definimos a property sort
   * que é um objeto que contém as propriedades by e partition, ambas do tipo string.
   * o by pode ser usado para especificar o critério de ordenação (por exemplo, "price", "latency", etc.)
   * e o partition pode ser usado para indicar a partição ou categoria de modelos a ser considerada na ordenação (por exemplo, "none", "gpt-3.5", "gpt-4", etc.).
   */
  provider: {
    sort: {
      by: "price" | "latency" | "throughput";
      partition: string;
    };
  };
};

export const config: ModelConfig = {
  apiKey: process.env.OPENROUTER_API_KEY as string,
  httpReferer: "http://localhost:3000",
  xTitle: "LLMs Integrations - POS",
  port: process.env.PORT ? parseInt(process.env.PORT) : 3000,
  models: [
    // top 1 para a listagem ordenada por preço
    "inclusionai/ling-2.6-1t:free",
    // top 4 para a listagem ordenada por preço
    "arcee-ai/trinity-large-preview",
    // top 5 para listagem de troughput
    "nvidia/nemotron-3-nano-30b-a3b:free",
  ],
  temperature: 0.2,
  maxTokens: 100,
  systemPrompt: "You are a helpful assistant.",
  provider: {
    sort: {
      by: "price", // "price", "latency", "throughput"
      partition: "none",
    },
  },
};
