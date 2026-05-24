import Link from "next/link";

interface Props {
  currentDate: string;
  prevDate: string | null;
  nextDate: string | null;
}

function formatDisplay(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function DateNav({ currentDate, prevDate, nextDate }: Props) {
  return (
    <div className="flex items-center justify-between gap-4 mb-8">
      <div>
        {prevDate ? (
          <Link
            href={`/date/${prevDate}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
          >
            ← {formatDisplay(prevDate).split(",")[0]}
          </Link>
        ) : (
          <span className="text-sm text-gray-300 dark:text-gray-600">← Earlier</span>
        )}
      </div>

      <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 text-center">
        {formatDisplay(currentDate)}
      </h1>

      <div>
        {nextDate ? (
          <Link
            href={`/date/${nextDate}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
          >
            {formatDisplay(nextDate).split(",")[0]} →
          </Link>
        ) : (
          <span className="text-sm text-gray-300 dark:text-gray-600">Latest →</span>
        )}
      </div>
    </div>
  );
}
