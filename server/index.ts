import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { RPCHandler } from "@orpc/server/fetch";
import { createRouter } from "../shared/router";

const router = createRouter(process.cwd());
const handler = new RPCHandler(router);

const app = new Elysia()
  .use(cors())
  .all("/rpc/*", async ({ request }) => {
    const { response } = await handler.handle(request, {
      prefix: "/rpc",
    });
    return response ?? new Response("Not Found", { status: 404 });
  }, { parse: "none" })
  .listen(3000);

console.log("[server] Running at http://localhost:3000");
