# orpc-electron-elysia

Isomorphic RPC architecture — same router, same client, running on **Electron** (desktop) or **Elysia** (web server).

Built with [oRPC](https://orpc.dev), the transport layer is swapped at build time while the business logic and typed client stay identical.

## Architecture

```
shared/
  router.ts              # Business logic (shared between both modes)
electron/
  main.ts                # Electron main process (MessagePort transport)
  preload.ts             # IPC bridge
server/
  index.ts               # Elysia server (HTTP/Fetch transport)
src/
  orpc-client.ts         # Auto-switches transport based on env
  App.tsx                # React UI
vite.config.ts           # Electron build config
vite.web.config.ts       # Web build config
```

## How it works

oRPC separates the **router** (your procedures) from the **transport** (how calls travel):

| Mode | Server adapter | Client link | Transport |
|------|---------------|-------------|-----------|
| Electron | `@orpc/server/message-port` | `@orpc/client/message-port` | IPC via MessagePort |
| Web | `@orpc/server/fetch` | `@orpc/client/fetch` | HTTP via Fetch API |

The client detects the mode via `VITE_TRANSPORT` and picks the right link automatically.

## Getting started

```bash
bun install
```

### Electron mode (desktop app)

```bash
bun run dev
```

### Web mode (browser + API server)

Run both in parallel:

```bash
bun run dev:server   # Elysia API on :3000
bun run dev:web      # Vite frontend on :5173
```

## Stack

- [oRPC](https://orpc.dev) — Type-safe RPC with pluggable transports
- [Electron](https://www.electronjs.org/) + [vite-plugin-electron](https://github.com/electron-vite/vite-plugin-electron)
- [Elysia](https://elysiajs.com/) — Bun-native web framework
- [React](https://react.dev) + [Vite](https://vitejs.dev)
