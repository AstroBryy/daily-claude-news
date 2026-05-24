import { notFound } from "next/navigation";
import { getPostsByDate, getArchiveDates } from "@/lib/posts";
import { DateNav } from "@/components/DateNav";
import { CategoryFilter } from "@/components/CategoryFilter";

export const revalidate = 3600;

interface Props {
  params: Promise<{ date: string }>;
}

function isValidDate(str: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(str);
}

export default async function DatePage({ params }: Props) {
  const { date } = await params;

  if (!isValidDate(date)) notFound();

  const [posts, allDates] = await Promise.all([
    getPostsByDate(date),
    getArchiveDates(),
  ]);

  const sortedDates = allDates.map((d) => d.date).sort();
  const idx = sortedDates.indexOf(date);
  const prevDate = idx > 0 ? sortedDates[idx - 1] : null;
  const nextDate = idx < sortedDates.length - 1 ? sortedDates[idx + 1] : null;

  const isToday = date === new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <DateNav currentDate={date} prevDate={prevDate} nextDate={nextDate} />

      {posts.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">📭</div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {isToday ? "Today's posts are being generated…" : "No posts for this date"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {isToday
              ? "Check back soon — content updates daily at 7am UTC."
              : "No content was published on this date."}
          </p>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {posts.length} update{posts.length !== 1 ? "s" : ""} today
            </p>
          </div>
          <CategoryFilter posts={posts} />
        </>
      )}
    </div>
  );
}

export async function generateMetadata({ params }: Props) {
  const { date } = await params;
  return {
    title: `Claude News — ${date}`,
    description: `Daily Claude and Anthropic updates for ${date}`,
  };
}
