// Pre-deploy guard for Vercel builds (see vercel.json buildCommand).
// Fails fast with a human message when DATABASE_URL is missing or still
// points at a local database, instead of letting `prisma migrate deploy`
// die with a cryptic P1001. Only enforced when VERCEL=1 so local Docker
// development (127.0.0.1) keeps working untouched.

const databaseUrl = process.env.DATABASE_URL ?? "";

if (process.env.VERCEL === "1") {
  const problems = [];
  if (databaseUrl === "") {
    problems.push(
      "DATABASE_URL is not set. Create a free Neon database and copy its DIRECT connection string into DATABASE_URL.",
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
  try {
    if (new URL(databaseUrl).hostname.includes("-pooler")) {
      console.log(
        "deploy-env: warning: DATABASE_URL looks pooled; use the DIRECT connection string or interactive transactions may fail.",
      );
    }
  } catch {
    // Already validated above; nothing to add.
  }
}

console.log("deploy-env: ok");
