import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Prisma Migrate needs a direct (non-pgbouncer) connection. The Neon
    // integration on Vercel injects it as DATABASE_URL_UNPOOLED; local
    // development only defines DATABASE_URL.
    url: process.env.DATABASE_URL_UNPOOLED ?? env("DATABASE_URL"),
  },
});
