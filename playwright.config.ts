import { existsSync, readFileSync } from "node:fs";

import { defineConfig } from "@playwright/test";

import { testDatabaseUrl } from "./e2e/test-database";

const port = 3100;

// Minimal .env loader (KEY="value" lines, no dependency) so `npm run
// test:e2e` works right after cloning with only a `.env` file present.
// Real environment values always win over the file.
for (const file of [".env", ".env.test"]) {
  if (!existsSync(file)) {
    continue;
  }
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "" || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }
    const key = trimmed.slice(0, trimmed.indexOf("=")).trim();
    if (process.env[key] !== undefined) {
      continue;
    }
    const raw = trimmed.slice(trimmed.indexOf("=") + 1).trim();
    process.env[key] =
      raw.startsWith('"') && raw.endsWith('"') ? raw.slice(1, -1) : raw;
  }
}

// Critical-flow smoke tests against the production build (`npm run build`
// first) with the shared Postgres test database. Trace and screenshots are
// captured only on failure to keep the suite fast and quiet. The `setup`
// project logs in once through /login and stores the session; every auth
// variable the server needs comes from the local `.env` via the loader
// above (or real environment, which always wins).
export default defineConfig({
  testDir: "./e2e",
  workers: 1,
  timeout: 60000,
  outputDir: "./test-results",
  globalSetup: "./e2e/global-setup",
  globalTeardown: "./e2e/global-teardown",
  projects: [
    { name: "setup", testMatch: /auth\.setup\.ts/ },
    {
      name: "smoke",
      testMatch: /smoke\.spec\.ts/,
      dependencies: ["setup"],
      use: { storageState: "./e2e/.auth/user.json" },
    },
  ],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    // Plain `next start` (standalone output is being removed).
    command: "npm run start -- -p 3100",
    port,
    reuseExistingServer: false,
    env: {
      ...process.env,
      PORT: String(port),
      HOSTNAME: "127.0.0.1",
      DATABASE_URL: testDatabaseUrl(),
      DATABASE_URL_UNPOOLED: testDatabaseUrl(),
    } as Record<string, string>,
    timeout: 120000,
  },
});
