import { config } from "./config.ts";
import { OpenRouterService } from "./openrouterService.ts";
import { createServer } from "./server.ts";

const routerService = new OpenRouterService(config);
const app = createServer(routerService);

const PORT = 3000;
await app.listen({ port: PORT, host: "0.0.0.0" });

app.log.info(`Server is running on http://localhost:${PORT}`);
// app
//   .inject({
//     method: "POST",
//     url: "/chat",
//     body: {
//       question: "What's rate limiting?",
//     },
//   })
//   .then((response) => {
//     console.log("Response from /chat:", response.json());
//   });
