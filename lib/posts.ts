import { sql } from "./db";
import type { Post, ArchiveEntry } from "./types";

export async function getPostsByDate(date: string): Promise<Post[]> {
  const rows = await sql`
    SELECT id, date::text, category, title, tldr, tags, source_url, created_at::text
    FROM posts
    WHERE date = ${date}::date
    ORDER BY category, id
  `;
  return rows as Post[];
}

export async function getArchiveDates(): Promise<ArchiveEntry[]> {
  const rows = await sql`
    SELECT date::text, COUNT(*)::int AS post_count
    FROM posts
    GROUP BY date
    ORDER BY date DESC
  `;
  return rows as ArchiveEntry[];
}

export async function getLatestDate(): Promise<string | null> {
  const rows = await sql`
    SELECT MAX(date)::text AS latest_date FROM posts
  `;
  return rows[0]?.latest_date ?? null;
}

export async function insertPost(post: {
  date: string;
  category: string;
  title: string;
  tldr: string;
  tags: string[];
  source_url?: string | null;
}): Promise<void> {
  await sql`
    INSERT INTO posts (date, category, title, tldr, tags, source_url)
    VALUES (
      ${post.date}::date,
      ${post.category},
      ${post.title},
      ${post.tldr},
      ${post.tags},
      ${post.source_url ?? null}
    )
  `;
}
