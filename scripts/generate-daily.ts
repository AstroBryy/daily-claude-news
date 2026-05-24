/**
 * Called by the GitHub Action each day to generate fresh posts via Claude API.
 * Runs as a standalone Node script (not a Next.js route) so it can use
 * the DATABASE_URL secret directly without an HTTP call.
 */
import Anthropic from "@anthropic-ai/sdk";
import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

if (!process.env.DATABASE_URL || !process.env.ANTHROPIC_API_KEY) {
  console.warn("Missing DATABASE_URL or ANTHROPIC_API_KEY — skipping generation.");
  process.exit(0);
}

const sql = neon(process.env.DATABASE_URL);
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const TODAY = new Date().toISOString().split("T")[0];

const PROMPT = `You are a tech journalist specializing in AI. Generate today's daily news updates about Claude and Anthropic for ${TODAY}.

Return a JSON array of 10-14 post objects. Each post must cover a DISTINCT topic. Spread coverage across:
- Claude model updates, capability improvements, and benchmarks
- New API features, developer tools, and SDK changes
- Claude.ai product features and UX improvements
- Agentic capabilities and computer use updates
- Safety research, Constitutional AI, and Anthropic policy
- Community highlights, notable use cases, and third-party integrations
- Anthropic company news and research publications

Each post must follow this EXACT JSON schema (no extra fields):
{
  "category": string (must be one of: "Models", "Reasoning", "Developer Tools", "API Features", "Vision & Docs", "Agentic", "Claude.ai", "Safety", "Multimodal"),
  "title": string (max 80 chars, punchy and informative),
  "tldr": string (2-4 clear sentences explaining what it is and why it matters to developers or users),
  "tags": string[] (2-4 lowercase single-word or hyphenated tags),
  "source_url": null
}

Return ONLY the raw JSON array. No markdown fences, no preamble, no explanation.`;

interface GeneratedPost {
  category: string;
  title: string;
  tldr: string;
  tags: string[];
  source_url: string | null;
}

async function generate() {
  console.log(`Generating posts for ${TODAY}...`);

  const rows = await sql`SELECT COUNT(*)::int as count FROM posts WHERE date = ${TODAY}::date`;
  if ((rows[0] as { count: number }).count > 0) {
    console.log("Posts already exist for today. Exiting.");
    process.exit(0);
  }

  const message = await client.messages.create({
    model: "claude-opus-4-7",
    max_tokens: 4096,
    messages: [{ role: "user", content: PROMPT }],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Unexpected response type from Claude API");

  const jsonText = content.text.trim().replace(/^```json?\n?/, "").replace(/\n?```$/, "");
  let posts: GeneratedPost[];
  try {
    posts = JSON.parse(jsonText);
  } catch {
    console.error("Failed to parse response:\n", content.text);
    process.exit(1);
  }

  for (const post of posts) {
    await sql`
      INSERT INTO posts (date, category, title, tldr, tags, source_url)
      VALUES (
        ${TODAY}::date,
        ${post.category},
        ${post.title},
        ${post.tldr},
        ${post.tags ?? []},
        ${post.source_url ?? null}
      )
    `;
    console.log(`  ✓ [${post.category}] ${post.title}`);
  }

  console.log(`\nInserted ${posts.length} posts for ${TODAY}.`);
}

generate().catch((err) => {
  console.error("Generation failed:", err);
  process.exit(1);
});
