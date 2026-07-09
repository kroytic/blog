import type { Metadata } from "next";
import { WritingListView } from "@/components/writing-list-view";
import { posts } from "@/content/posts";

export const metadata: Metadata = {
  title: "Writing",
};

export default function WritingPage() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return <WritingListView posts={sorted} />;
}
