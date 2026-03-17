import { os } from "@orpc/server";
import fs from "node:fs";
import path from "node:path";

function readCounter(filePath: string): number {
  try {
    return parseInt(fs.readFileSync(filePath, "utf-8"), 10) || 0;
  } catch {
    return 0;
  }
}

function writeCounter(filePath: string, value: number): void {
  fs.writeFileSync(filePath, String(value), "utf-8");
}

export function createRouter(dataDir: string) {
  const counterFile = path.join(dataDir, "counter.txt");

  return {
    increment: os.handler(async () => {
      const current = readCounter(counterFile);
      const next = current + 1;
      writeCounter(counterFile, next);
      console.log(`[oRPC] Counter incremented: ${next}`);
      return { count: next };
    }),

    getCount: os.handler(async () => {
      const count = readCounter(counterFile);
      console.log(`[oRPC] Counter read: ${count}`);
      return { count };
    }),

    resetCounter: os.handler(async () => {
      writeCounter(counterFile, 0);
      console.log(`[oRPC] Counter reset to 0`);
      return { count: 0 };
    }),
  };
}

export type Router = ReturnType<typeof createRouter>;
