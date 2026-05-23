import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);

async function migrate() {
  console.log("Running migration...");

  await sql`
    CREATE TABLE IF NOT EXISTS posts (
      id         SERIAL PRIMARY KEY,
      date       DATE         NOT NULL,
      category   VARCHAR(100) NOT NULL,
      title      VARCHAR(500) NOT NULL,
      tldr       TEXT         NOT NULL,
      tags       TEXT[]       DEFAULT '{}',
      source_url TEXT,
      created_at TIMESTAMPTZ  DEFAULT NOW()
    )
  `;

  await sql`CREATE INDEX IF NOT EXISTS idx_posts_date     ON posts(date)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category)`;

  console.log("Migration complete.");
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
