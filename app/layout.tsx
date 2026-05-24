import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Claude News",
  description: "Your daily TLDR on everything Claude and Anthropic.",
  openGraph: {
    title: "Daily Claude News",
    description: "Your daily TLDR on everything Claude and Anthropic.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <header className="sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 dark:text-white hover:opacity-80 transition-opacity">
              <span className="text-xl">⚡</span>
              <span>Daily Claude News</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium text-gray-500 dark:text-gray-400">
              <Link href="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                Today
              </Link>
              <Link href="/archive" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                Archive
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t border-gray-200 dark:border-gray-800 py-6 mt-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-xs text-gray-400 dark:text-gray-600">
            Daily Claude News — Auto-generated summaries about Claude &amp; Anthropic. Not affiliated with Anthropic.
          </div>
        </footer>
      </body>
    </html>
  );
}
