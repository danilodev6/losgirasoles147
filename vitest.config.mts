import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const rootDir = dirname(fileURLToPath(import.meta.url));

// Shared Postgres test database (local `reservas-pg` docker container).
// Server modules build their shared client from DATABASE_URL at import time,
// so default it to the isolated test database for the whole test run. An
// explicitly set DATABASE_URL or TEST_DATABASE_URL is always respected.
const testDatabaseUrl =
  process.env.TEST_DATABASE_URL ??
  "postgresql://reservas:reservas@127.0.0.1:5433/reservas_test";
process.env.TEST_DATABASE_URL ??= testDatabaseUrl;
process.env.DATABASE_URL ??= testDatabaseUrl;

export default defineConfig({
  resolve: {
    // Mirrors the "@/*" path alias from tsconfig.json.
    alias: { "@": resolve(rootDir, "src") },
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    globalSetup: "./tests/global-setup.ts",
    // Every suite shares one Postgres test database and isolates itself with
    // TRUNCATE, so files must run sequentially to never see each other's rows.
    fileParallelism: false,
  },
});
