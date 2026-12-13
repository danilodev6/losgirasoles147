// Pre-deploy guard for Vercel builds (see vercel.json buildCommand).
// Fails fast with a human message when the database URL is missing, points
// at a local database, or uses Neon's pooled endpoint (migrations and
// Prisma's interactive transactions need the direct connection).
// Only enforced when VERCEL=1 so local Docker development keeps working.

// Neon's Vercel integration injects the pooled URL as DATABASE_URL and the
// direct one as DATABASE_URL_UNPOOLED. Prefer the direct one, matching
// src/server/db.ts and prisma.config.ts.
const databaseUrl =
  process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? "";

if (process.env.VERCEL === "1") {
  const problems = [];
  if (databaseUrl === "") {
    problems.push(
      "DATABASE_URL is not set. Create a free Neon database and copy its DIRECT connection string into DATABASE_URL_UNPOOLED.",
    );
  } else {
    let host = "";
    try {
      host = new URL(databaseUrl).hostname;
    } catch {
      problems.push(
        `DATABASE_URL is not a valid URL: ${databaseUrl.slice(0, 24)}…`,
      );
    }
    if (["localhost", "127.0.0.1", "0.0.0.0", "::1"].includes(host)) {
      problems.push(
        `DATABASE_URL points at a local database (${host}). On Vercel it must be the DIRECT connection string from your free Neon database.`,
      );
    }
    if (host.includes("-pooler")) {
      problems.push(
        "DATABASE_URL points at Neon's pooled endpoint (host contains -pooler). Add the DIRECT connection string as DATABASE_URL_UNPOOLED (or replace DATABASE_URL with it) so migrations and interactive transactions work.",
      );
    }
  }
  for (const key of ["APP_USER", "APP_PASSWORD_HASH", "SESSION_SECRET"]) {
    if (!process.env[key]) {
      problems.push(`${key} is not set. Add it in Project Settings → Environment Variables.`);
    }
  }
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`deploy-env: ${problem}`);
    }
    process.exit(1);
  }
}

console.log("deploy-env: ok");
