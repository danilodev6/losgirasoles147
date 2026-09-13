// Shared Postgres database for Playwright runs. The suite migrates and
// truncates it (see global-setup/global-teardown), so the development
// database is never at risk and no throwaway files are needed.
export const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ??
  "postgresql://reservas:reservas@127.0.0.1:5433/reservas_test";

export function testDatabaseUrl(): string {
  return TEST_DATABASE_URL;
}
