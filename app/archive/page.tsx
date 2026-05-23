import Link from "next/link";
import { getArchiveDates } from "@/lib/posts";

export const revalidate = 3600;
export const metadata = {
  title: "Archive — Daily Claude News",
  description: "Browse all past Claude and Anthropic daily updates",
};

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function ArchivePage() {
  const dates = await getArchiveDates();
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Archive</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {dates.length} day{dates.length !== 1 ? "s" : ""} of Claude updates
        </p>
      </div>

      {dates.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p>No posts yet. Check back after the first generation runs.</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {dates.map(({ date, post_count }) => {
            const isToday = date === today;
            return (
              <li key={date}>
                <Link
                  href={`/date/${date}`}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-center gap-3">
                    {isToday && (
                      <span className="text-xs font-semibold bg-blue-500 text-white px-2 py-0.5 rounded-full">
                        Today
                      </span>
                    )}
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {formatDate(date)}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0">
                    {post_count} update{post_count !== 1 ? "s" : ""} →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
