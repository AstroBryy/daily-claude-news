import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { insertPost, getPostsByDate } from "@/lib/posts";

const GENERATION_PROMPT = `You are a tech journalist specializing in AI. Generate today's daily news updates about Claude and Anthropic.

Return a JSON array of 10-14 post objects. Each post must cover a distinct topic. Focus on:
- Recent Claude model updates, capabilities, and benchmarks
- New API features, developer tools, and SDK changes
- Claude.ai product features and UX improvements
- Agentic capabilities and computer use updates
- Safety research and Constitutional AI developments
- Community highlights, use cases, and integrations
- Anthropic company news and research publications

Each post must follow this exact JSON schema:
{
  "category": string (one of: "Models", "Reasoning", "Developer Tools", "API Features", "Vision & Docs", "Agentic", "Claude.ai", "Safety", "Multimodal"),
  "title": string (max 80 chars, punchy and informative),
  "tldr": string (2-4 sentences, plain English, explain what it is and why it matters),
  "tags": string[] (2-4 lowercase single-word tags),
  "source_url": string | null (only include if you are certain the URL is accurate)
}

Return ONLY the JSON array, no markdown, no explanation.`;

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-cron-secret");
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const today = new Date().toISOString().split("T")[0];

  const existing = await getPostsByDate(today);
  if (existing.length > 0) {
    return NextResponse.json({ message: "Already generated today", count: existing.length });
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const message = await client.messages.create({
    model: "claude-opus-4-7",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: `${GENERATION_PROMPT}\n\nToday's date: ${today}`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    return NextResponse.json({ error: "Unexpected response type" }, { status: 500 });
  }

  let posts: Array<{
    category: string;
    title: string;
    tldr: string;
    tags: string[];
    source_url: string | null;
  }>;

  try {
    const jsonText = content.text.trim().replace(/^```json?\n?/, "").replace(/\n?```$/, "");
    posts = JSON.parse(jsonText);
  } catch {
    return NextResponse.json({ error: "Failed to parse Claude response", raw: content.text }, { status: 500 });
  }

  for (const post of posts) {
    await insertPost({
      date: today,
      category: post.category,
      title: post.title,
      tldr: post.tldr,
      tags: post.tags ?? [],
      source_url: post.source_url ?? null,
    });
  }

  return NextResponse.json({ message: "Generated", date: today, count: posts.length });
}
