"use client";

import Link from "next/link";
import { useThemeStyle } from "@/lib/theme";
import type { Post } from "@/content/posts";
import styles from "./writing-list-view.module.css";

export function WritingListView({ posts }: { posts: Post[] }) {
  const { style } = useThemeStyle();

  if (style === "terminal") {
    return (
      <div>
        <div className={styles.termHeading}>$ ls -la writing/</div>
        {posts.map((post) => (
          <Link key={post.slug} href={`/writing/${post.slug}`} className={styles.termEntry}>
            <div className={styles.termEntryHead}>
              <span className={styles.termEntryDate}>{post.date}</span>
              <span className={styles.termEntryTitle}>{post.slug}.md</span>
            </div>
            <p className={styles.termEntryExcerpt}>{post.excerpt}</p>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1 className={styles.edHeading}>Writing</h1>
      {posts.map((post) => (
        <Link key={post.slug} href={`/writing/${post.slug}`} className={styles.edEntry}>
          <div className={styles.edEntryTop}>
            <span className={styles.edEntryTitle}>{post.title}</span>
            <span className={styles.edEntryDate}>
              {new Date(post.date).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <p className={styles.edEntryExcerpt}>{post.excerpt}</p>
        </Link>
      ))}
    </div>
  );
}
