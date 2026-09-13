import { Client } from "pg";

import { TEST_DATABASE_URL } from "./test-database";

// Empties the shared Postgres test database after the suite, successful or
// not. The database itself is left in place for the next run.
async function globalTeardown(): Promise<void> {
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

export default globalTeardown;
