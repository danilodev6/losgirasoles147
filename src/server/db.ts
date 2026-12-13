import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/prisma/client";

// Server-only database access. This module opens a pooled PostgreSQL
// connection, so it must never be imported from client components. UI code
// reaches it through Server Actions and Route Handlers.

function resolveConnectionString(url?: string): string {
  // Neon's Vercel integration exposes the pooled URL as DATABASE_URL and the
  // direct one as DATABASE_URL_UNPOOLED. Prisma's interactive transactions
  // and migrations need the direct connection, so prefer it when present.
  const connectionString =
    url ?? process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (connectionString === undefined || connectionString.trim() === "") {
    throw new Error(
      "DATABASE_URL is not set. Point it at the PostgreSQL database.",
    );
  }
  return connectionString;
}

const clientPools = new WeakMap<PrismaClient, Pool>();

// Creates an isolated client over its own connection pool. Tests use this
// factory with a dedicated database; application code uses the shared
// singleton below.
export function createDatabaseClient(url?: string): PrismaClient {
  const pool = new Pool({ connectionString: resolveConnectionString(url) });
  const adapter = new PrismaPg(pool);
  const client = new PrismaClient({ adapter });
  clientPools.set(client, pool);
  return client;
}

interface GlobalWithDatabaseClient {
  databaseClient?: PrismaClient;
}

const globalForDatabase = globalThis as unknown as GlobalWithDatabaseClient;

// Cached on globalThis in every environment: reused across hot reloads in
// development (avoids pool exhaustion) and across invocations wherever the
// serverless runtime reuses the module scope (standard and safe).
export const db: PrismaClient =
  globalForDatabase.databaseClient ?? createDatabaseClient();

globalForDatabase.databaseClient = db;

// Releases the underlying pool. Scripts and tests call this during teardown
// so the process exits cleanly.
export async function disconnectDatabase(
  client: PrismaClient = db,
): Promise<void> {
  try {
    await client.$disconnect();
  } finally {
    const pool = clientPools.get(client);
    if (pool !== undefined) {
      clientPools.delete(client);
      await pool.end();
    }
  }
}
