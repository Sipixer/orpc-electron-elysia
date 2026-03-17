import { createORPCClient, type ClientLink } from "@orpc/client";
import type { RouterClient } from "@orpc/server";
import type { Router } from "../shared/router";

let link: ClientLink<Record<never, never>>;

if (import.meta.env.VITE_TRANSPORT === "server") {
  const { RPCLink } = await import("@orpc/client/fetch");
  link = new RPCLink({
    url: import.meta.env.VITE_API_URL || "http://localhost:3000/rpc",
  });
} else {
  const { RPCLink } = await import("@orpc/client/message-port");
  const { port1, port2 } = new MessageChannel();
  window.postMessage("start-orpc-client", "*", [port2]);
  port1.start();
  link = new RPCLink({ port: port1 });
}

export const client: RouterClient<Router> = createORPCClient(link);
