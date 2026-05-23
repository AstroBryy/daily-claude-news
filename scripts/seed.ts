import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);

const TODAY = "2026-05-23";

const SEED_POSTS = [
  // ── Models ──────────────────────────────────────────────────────────────
  {
    category: "Models",
    title: "Claude Opus 4.7: Anthropic's Most Capable Model",
    tldr:
      "Claude Opus 4.7 is Anthropic's flagship model, leading on complex reasoning, nuanced writing, and multi-step problem solving. It supports a 200K-token context window and is optimized for the most demanding enterprise and research workloads. Best used when quality and reasoning depth matter more than speed or cost.",
    tags: ["opus", "models", "flagship"],
    source_url: null,
  },
  {
    category: "Models",
    title: "Claude Sonnet 4.6: The Performance Sweet Spot",
    tldr:
      "Claude Sonnet 4.6 strikes the ideal balance between intelligence and throughput, making it the go-to model for most production applications. It delivers near-Opus quality at a fraction of the cost and latency, with strong coding, analysis, and instruction-following capabilities. Most developers default to Sonnet for general-purpose API usage.",
    tags: ["sonnet", "models", "production"],
    source_url: null,
  },
  {
    category: "Models",
    title: "Claude Haiku 4.5: Ultra-Fast and Affordable",
    tldr:
      "Claude Haiku 4.5 is the smallest and fastest model in the Claude 4 family, built for latency-sensitive and high-volume tasks like real-time chat, autocomplete, and lightweight classification. Despite its speed, Haiku 4.5 still outperforms many larger models from prior generations. It's the right choice when cost and response time are the primary constraints.",
    tags: ["haiku", "models", "fast"],
    source_url: null,
  },
  // ── Reasoning ───────────────────────────────────────────────────────────
  {
    category: "Reasoning",
    title: "Extended Thinking: Claude Reasons Step-by-Step Before Answering",
    tldr:
      "Extended Thinking mode lets Claude spend additional compute working through a problem internally before producing its final response — similar to chain-of-thought but built into the model. This dramatically improves accuracy on math, logic, multi-step planning, and scientific reasoning tasks. Developers can control the thinking budget via the API to trade off cost against quality.",
    tags: ["thinking", "reasoning", "cot"],
    source_url: null,
  },
  {
    category: "Reasoning",
    title: "200K Token Context Window: Reason Over Entire Codebases",
    tldr:
      "All Claude 4 models support a 200,000-token context window, equivalent to roughly 150,000 words or an entire large codebase in a single prompt. Claude can maintain coherence and accurately reference information anywhere in that context — not just the beginning or end. This enables use cases like full-document analysis, long-running conversations, and multi-file code review.",
    tags: ["context", "memory", "longform"],
    source_url: null,
  },
  // ── Developer Tools ─────────────────────────────────────────────────────
  {
    category: "Developer Tools",
    title: "Claude Code: An AI-Native CLI for Software Engineering",
    tldr:
      "Claude Code is Anthropic's official command-line tool that brings Claude directly into your terminal and IDE. It can read and edit files, run shell commands, manage git history, and complete multi-step coding tasks autonomously with minimal interruptions. Available as a VS Code and JetBrains extension, it's designed for deep integration into real developer workflows.",
    tags: ["claude-code", "cli", "ide"],
    source_url: null,
  },
  {
    category: "Developer Tools",
    title: "MCP (Model Context Protocol): Standardized Tool Integration",
    tldr:
      "The Model Context Protocol (MCP) is an open standard that lets Claude connect to external tools, databases, APIs, and services through a consistent plugin interface. Developers can build MCP servers to expose custom capabilities — from querying a database to controlling a browser — and Claude will invoke them as needed during a task. MCP is already supported by dozens of first- and third-party integrations.",
    tags: ["mcp", "tools", "integrations"],
    source_url: null,
  },
  // ── API Features ────────────────────────────────────────────────────────
  {
    category: "API Features",
    title: "Tool Use & Function Calling: Give Claude External Capabilities",
    tldr:
      "Claude's tool use API lets you define custom functions (tools) with JSON schemas, and Claude will decide when to call them, construct the correct arguments, and incorporate the results into its response. This enables building fully autonomous agents that can search the web, query databases, control software, or execute code. Claude 4 models are particularly reliable at choosing the right tool and parsing results correctly.",
    tags: ["tools", "function-calling", "agents"],
    source_url: null,
  },
  {
    category: "API Features",
    title: "Prompt Caching: Cut Costs up to 90% on Repeated Context",
    tldr:
      "Anthropic's prompt caching feature allows you to cache a large, static portion of your prompt (like a system prompt, long document, or code file) and reuse it across multiple requests without re-processing it. This can reduce latency by up to 85% and cut costs by up to 90% on the cached portion. It's ideal for any application where the same long context is used repeatedly.",
    tags: ["caching", "cost", "performance"],
    source_url: null,
  },
  {
    category: "API Features",
    title: "Streaming API: Real-Time Token-by-Token Output",
    tldr:
      "Claude's streaming API delivers tokens as they're generated rather than waiting for the full response, enabling responsive user experiences for chat, autocomplete, and long-form content generation. Server-sent events (SSE) are used to stream both text content and tool calls. All Claude 4 models support streaming with low time-to-first-token.",
    tags: ["streaming", "api", "real-time"],
    source_url: null,
  },
  {
    category: "API Features",
    title: "Batch API: Process Thousands of Requests at Half the Cost",
    tldr:
      "The Claude Batch API lets you submit large volumes of requests asynchronously and retrieve results within 24 hours — at 50% of the standard API price. It's designed for bulk workloads like dataset annotation, document classification, offline report generation, and large-scale evaluations. No concurrency limits and no real-time latency requirements make it ideal for background pipelines.",
    tags: ["batch", "api", "cost"],
    source_url: null,
  },
  // ── Vision & Docs ────────────────────────────────────────────────────────
  {
    category: "Vision & Docs",
    title: "Native Vision: Analyze Images, Charts, and Screenshots",
    tldr:
      "All Claude 4 models accept images directly in the API — including photos, diagrams, charts, screenshots, and handwritten notes. Claude can describe what it sees, extract structured data, answer questions about image content, and reason across text and visuals together. Image input works alongside tool use, extended thinking, and all other API features.",
    tags: ["vision", "images", "multimodal"],
    source_url: null,
  },
  {
    category: "Vision & Docs",
    title: "PDF & Document Processing: Read Full Documents Natively",
    tldr:
      "Claude can ingest and understand PDF documents natively through the API, preserving structure, layout, and embedded images. This makes it easy to build document analysis pipelines — contracts, research papers, financial statements, technical manuals — without pre-processing or conversion steps. Claude handles multi-page PDFs within its 200K context window.",
    tags: ["pdf", "documents", "extraction"],
    source_url: null,
  },
  // ── Agentic ──────────────────────────────────────────────────────────────
  {
    category: "Agentic",
    title: "Computer Use: Claude Can Control Desktop Applications",
    tldr:
      "Computer Use is a Claude capability that allows it to control a computer — clicking, typing, scrolling, and running commands — to complete multi-step tasks in real software environments. Claude can use web browsers, desktop apps, terminals, and GUI tools to accomplish goals that previously required scripted automation. It's available through the API and is currently in preview/beta.",
    tags: ["computer-use", "automation", "agents"],
    source_url: null,
  },
  {
    category: "Agentic",
    title: "Multi-Agent Systems: Claude as Orchestrator and Worker",
    tldr:
      "Claude can operate both as an orchestrator directing other agents and as a subagent executing specific tasks within larger systems. Anthropic provides the Claude Agent SDK for building structured multi-agent pipelines, with built-in support for tool handoffs, state management, and error recovery. This enables complex workflows where multiple Claude instances work in parallel on different subtasks.",
    tags: ["agents", "orchestration", "sdk"],
    source_url: null,
  },
  // ── Claude.ai ────────────────────────────────────────────────────────────
  {
    category: "Claude.ai",
    title: "Projects: Persistent Context and Memory Across Conversations",
    tldr:
      "Projects on Claude.ai give users a persistent workspace where Claude remembers uploaded files, previous conversations, and custom instructions across sessions. You can attach documents, code files, and notes to a project once and reference them in every subsequent chat without re-uploading. Projects make Claude feel like a long-term collaborator rather than a stateless chatbot.",
    tags: ["projects", "memory", "claude-ai"],
    source_url: null,
  },
  {
    category: "Claude.ai",
    title: "Artifacts: Generate and Preview Code, Documents, and Apps",
    tldr:
      "Artifacts is a Claude.ai feature that displays generated content — HTML pages, React components, SVGs, documents, and code — in a live preview pane alongside the conversation. Users can iterate on artifacts in real-time, and Claude will update the artifact in place as the conversation evolves. Artifacts can be copied, downloaded, or published directly from the interface.",
    tags: ["artifacts", "preview", "code"],
    source_url: null,
  },
  {
    category: "Claude.ai",
    title: "Web Search Integration: Real-Time Information Access",
    tldr:
      "Claude.ai includes built-in web search that lets Claude look up current information, news, prices, and facts in real time rather than relying solely on its training data. When Claude searches, it cites its sources so users can verify the information. The search feature is especially valuable for time-sensitive queries and topics that evolve quickly.",
    tags: ["search", "web", "real-time"],
    source_url: null,
  },
  // ── Safety ───────────────────────────────────────────────────────────────
  {
    category: "Safety",
    title: "Constitutional AI: Safety Baked In from the Ground Up",
    tldr:
      "Anthropic trains Claude using Constitutional AI (CAI), a technique where Claude learns to critique and revise its own outputs according to a set of principles during training — rather than relying purely on human feedback. This approach produces a model that is helpful, harmless, and honest by design, not just by instruction. CAI is a core part of Anthropic's responsible scaling approach.",
    tags: ["safety", "cai", "alignment"],
    source_url: null,
  },
  {
    category: "Safety",
    title: "Responsible Scaling Policy: Commitments Around Powerful AI",
    tldr:
      "Anthropic's Responsible Scaling Policy (RSP) is a public commitment to pause or limit deployment of Claude models if they reach certain capability thresholds that could pose serious risks. The RSP defines safety levels (ASL-1 through ASL-4) and the evaluations required before moving between them. It's one of the most detailed public safety frameworks published by a frontier AI lab.",
    tags: ["rsp", "safety", "policy"],
    source_url: null,
  },
  // ── Multimodal ───────────────────────────────────────────────────────────
  {
    category: "Multimodal",
    title: "Code Generation Across 20+ Languages",
    tldr:
      "Claude excels at writing, reviewing, debugging, and explaining code across Python, TypeScript, JavaScript, Rust, Go, Java, C++, SQL, and many more languages. It understands project structure, can refactor across multiple files, write tests, and explain complex logic in plain English. Claude Code integrates this directly into the terminal and IDE for a seamless developer experience.",
    tags: ["code", "programming", "languages"],
    source_url: null,
  },
  {
    category: "Multimodal",
    title: "Multilingual Support: Fluent Across Dozens of Languages",
    tldr:
      "Claude 4 models are fluent in English, Spanish, French, German, Italian, Portuguese, Japanese, Korean, Chinese, and many other languages, including code-switching mid-conversation. Claude maintains consistent reasoning quality and personality across languages rather than degrading to template-like responses. This makes it viable for global products without language-specific model variants.",
    tags: ["multilingual", "languages", "global"],
    source_url: null,
  },
];

async function seed() {
  console.log(`Seeding ${SEED_POSTS.length} posts for ${TODAY}...`);

  const existing = await sql`SELECT COUNT(*)::int as count FROM posts WHERE date = ${TODAY}::date`;
  if ((existing[0] as { count: number }).count > 0) {
    console.log("Posts for today already exist. Skipping seed.");
    process.exit(0);
  }

  for (const post of SEED_POSTS) {
    await sql`
      INSERT INTO posts (date, category, title, tldr, tags, source_url)
      VALUES (
        ${TODAY}::date,
        ${post.category},
        ${post.title},
        ${post.tldr},
        ${post.tags},
        ${post.source_url}
      )
    `;
    console.log(`  ✓ ${post.category}: ${post.title}`);
  }

  console.log(`\nSeeded ${SEED_POSTS.length} posts successfully.`);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
