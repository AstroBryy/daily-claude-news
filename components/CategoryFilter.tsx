"use client";

import { useState, useMemo } from "react";
import type { Post } from "@/lib/types";
import { PostCard } from "./PostCard";

interface Props {
  posts: Post[];
}

export function CategoryFilter({ posts }: Props) {
  const [active, setActive] = useState<string | null>(null);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    return posts.filter((p) => {
      if (seen.has(p.category)) return false;
      seen.add(p.category);
      return true;
    }).map((p) => p.category);
  }, [posts]);

  const filtered = active ? posts.filter((p) => p.category === active) : posts;

  return (
    <div>
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActive(null)}
            className={`text-sm px-3 py-1.5 rounded-full font-medium transition-colors ${
              active === null
                ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
          >
            All ({posts.length})
          </button>
          {categories.map((cat) => {
            const count = posts.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat === active ? null : cat)}
                className={`text-sm px-3 py-1.5 rounded-full font-medium transition-colors ${
                  active === cat
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
