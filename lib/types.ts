export interface Post {
  id: number;
  date: string; // YYYY-MM-DD
  category: string;
  title: string;
  tldr: string;
  tags: string[];
  source_url: string | null;
  created_at: string;
}

export interface ArchiveEntry {
  date: string;
  post_count: number;
}
