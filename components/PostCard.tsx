"use client";

import { useState } from "react";
import type { Post } from "@/lib/types";

const CATEGORY_COLORS: Record<string, string> = {
  Models: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
  Reasoning: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  "Developer Tools": "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
  "API Features": "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  "Vision & Docs": "bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300",
  Agentic: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
  "Claude.ai": "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
  Safety: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  Multimodal: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300",
};

const DEFAULT_COLOR = "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";

export function PostCard({ post }: { post: Post }) {
  const [expanded, setExpanded] = useState(false);
  const badgeColor = CATEGORY_COLORS[post.category] ?? DEFAULT_COLOR;

  return (
    <article className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${badgeColor}`}>
          {post.category}
        </span>
        {post.source_url && (
          <a
            href={post.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 shrink-0"
          >
            Source ↗
          </a>
        )}
      </div>

      <h2 className="text-base font-bold text-gray-900 dark:text-gray-100 mb-2 leading-snug">
        {post.title}
      </h2>

      <p className={`text-sm text-gray-600 dark:text-gray-300 leading-relaxed ${!expanded ? "line-clamp-3" : ""}`}>
        {post.tldr}
      </p>

      {post.tldr.length > 200 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      {post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
