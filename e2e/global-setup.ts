import { execFileSync } from "node:child_process";

import { Client } from "pg";

import { TEST_DATABASE_URL } from "./test-database";

// Migrates and empties the shared Postgres test database before the suite.
// Runs before the web server starts, so the server always boots against a
// clean isolated database. The database itself is left in place afterwards.
async function globalSetup(): Promise<void> {
  console.log(
    `[setup] env check APP_USER=${process.env.APP_USER ?? "MISSING"} ` +
      `HASH=${process.env.APP_PASSWORD_HASH === undefined ? "MISSING" : `present(len=${process.env.APP_PASSWORD_HASH.length})`} ` +
      `SECRET=${process.env.SESSION_SECRET === undefined ? "MISSING" : "present"}`,
  );
  const packageRunner = process.platform === "win32" ? "npx.cmd" : "npx";
  execFileSync(packageRunner, ["prisma", "migrate", "deploy"], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      DATABASE_URL: TEST_DATABASE_URL,
      DATABASE_URL_UNPOOLED: TEST_DATABASE_URL,
    },
    stdio: "pipe",
    timeout: 180000,
  });
  const client = new Client({ connectionString: TEST_DATABASE_URL });
  await client.connect();
  try {
    await client.query(
      'TRUNCATE "Reservation", "Expense" RESTART IDENTITY CASCADE',
    );
  } finally {
    await client.end();
  }
}

export default globalSetup;
