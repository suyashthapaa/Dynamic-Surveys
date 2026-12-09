import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma CLI commands (migrate) use this URL. Prefer a direct (non-pooled)
// connection when one is available: DIRECT_URL, or DATABASE_URL_UNPOOLED as
// provided by Vercel's Postgres (Neon) integration. `prisma generate` does not
// need a database, so a missing URL must not fail the build.
const migrationUrl =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.DATABASE_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  ...(migrationUrl ? { datasource: { url: migrationUrl } } : {}),
});
