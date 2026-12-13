import { execFileSync } from "node:child_process";

import type { PrismaClient } from "@/generated/prisma/client";
import { createDatabaseClient, disconnectDatabase } from "@/server/db";

const MIGRATION_TIMEOUT_MS = 120000;

// Shared Postgres database used by every suite. Override with
// TEST_DATABASE_URL only when a custom Postgres instance is needed; the
// default matches the local `reservas-pg` docker container.
export const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ??
  "postgresql://reservas:reservas@127.0.0.1:5433/reservas_test";

// Hands out a fresh client against the shared test database and empties both
// tables first, so suites never see each other's rows. The schema itself is
// migrated once by tests/global-setup.ts, not per suite.
export interface IsolatedDatabase {
  client: PrismaClient;
  cleanup: () => Promise<void>;
}

export async function createIsolatedDatabase(): Promise<IsolatedDatabase> {
  const client = createDatabaseClient(TEST_DATABASE_URL);
  try {
    await client.$connect();
  } catch (cause) {
    await disconnectDatabase(client).catch(() => undefined);
    throw new Error(
      `Cannot reach the Postgres test database (${TEST_DATABASE_URL}). ` +
        "Start it with `docker start reservas-pg` and make sure it exists.",
      { cause },
    );
  }
  await client.$executeRawUnsafe(
    'TRUNCATE "Reservation", "Expense" RESTART IDENTITY CASCADE',
  );
  return {
    client,
    cleanup: async () => {
      await disconnectDatabase(client);
    },
  };
}

// Applies all Prisma migrations to the database at the given URL. The global
// setup calls this once; suites never call it directly.
export function applyMigrations(url: string): void {
  // npx resolves through npx.cmd on Windows without shell-specific syntax.
  const packageRunner = process.platform === "win32" ? "npx.cmd" : "npx";
  execFileSync(packageRunner, ["prisma", "migrate", "deploy"], {
    env: { ...process.env, DATABASE_URL: url, DATABASE_URL_UNPOOLED: url },
    stdio: "pipe",
    timeout: MIGRATION_TIMEOUT_MS,
  });
}
