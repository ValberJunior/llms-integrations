# llms-integrations

Servidor HTTP minimalista que expõe uma API de chat com roteamento inteligente de LLMs via [OpenRouter](https://openrouter.ai/). O roteamento pode priorizar modelos por **preço**, **latência** ou **throughput**.

## Stack

- **Runtime:** Node.js (ESM nativo, sem build step)
- **Framework:** Fastify
- **LLM Gateway:** OpenRouter SDK (`@openrouter/sdk`)
- **Testes:** Node.js built-in test runner (`node:test`)

## Estrutura

```
src/
  config.ts            # Configuração central (modelos, provider sort, etc.)
  openrouterService.ts # Wrapper do OpenRouter SDK
  server.ts            # Definição das rotas Fastify
  index.ts             # Entrypoint — sobe o servidor
__tests__/
  router.e2e.test.ts   # Testes E2E da rota /chat
```

## Configuração

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:

```env
OPENROUTER_API_KEY=<sua_chave_aqui>
```

A chave pode ser obtida em [openrouter.ai/keys](https://openrouter.ai/keys).

## Instalação

```bash
npm install
```

## Uso

### Subir o servidor

```bash
npm run dev
```

O servidor sobe em `http://localhost:3000`.

### Endpoint

**POST** `/chat`

```json
// Request
{
  "question": "What's rate limiting?"
}

// Response
{
  "answer": {
    "model": "inclusionai/ling-2.6-1t:free",
    "content": "Rate limiting is..."
  }
}
```

Requisitos do body:
- `question` — string, mínimo 5 caracteres, obrigatório.

### Exemplo com curl

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "What is rate limiting?"}'
```

## Critérios de roteamento

O roteamento é controlado pelo campo `provider.sort.by` em `src/config.ts`:

| Valor        | Comportamento                              |
|--------------|--------------------------------------------|
| `price`      | Prioriza o modelo mais barato              |
| `latency`    | Prioriza o modelo com menor latência       |
| `throughput` | Prioriza o modelo com maior throughput     |

Os modelos configurados por padrão são:

- `inclusionai/ling-2.6-1t:free`
- `arcee-ai/trinity-large-preview`
- `nvidia/nemotron-3-nano-30b-a3b:free`

## Testes

```bash
# Execução única
npm test

# Watch mode (re-executa ao salvar)
npm run test:dev
```

Os testes são E2E e fazem chamadas reais à API do OpenRouter — a variável `OPENROUTER_API_KEY` precisa estar definida no `.env`.
