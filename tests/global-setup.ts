import { TEST_DATABASE_URL, applyMigrations } from "./database-helpers";

// Migrates the shared Postgres test database once before any suite runs.
// Every suite then starts from this schema and isolates itself with TRUNCATE
// (see createIsolatedDatabase), so no per-file migration is needed.
export default function globalSetup(): void {
  applyMigrations(TEST_DATABASE_URL);
}
