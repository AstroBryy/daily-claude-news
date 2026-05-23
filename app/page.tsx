import { redirect } from "next/navigation";
import { getLatestDate } from "@/lib/posts";

export const revalidate = 3600;

export default async function HomePage() {
  const today = new Date().toISOString().split("T")[0];
  const latest = await getLatestDate().catch(() => null);
  redirect(`/date/${latest ?? today}`);
}
