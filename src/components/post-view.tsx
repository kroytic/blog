"use client";

import Link from "next/link";
import { useThemeStyle } from "@/lib/theme";
import type { Post } from "@/content/posts";
import styles from "./post-view.module.css";

export function PostView({ post }: { post: Post }) {
  const { style } = useThemeStyle();

  if (style === "terminal") {
    return (
      <div>
        <Link href="/writing" className={styles.termBack}>
          $ cd ..
        </Link>
        <div className={styles.termMeta}>{post.date}</div>
        <h1 className={styles.termTitle}>{post.title}</h1>
        <div className={styles.termBody}>
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link href="/writing" className={styles.edBack}>
        &larr; Writing
      </Link>
      <div className={styles.edMeta}>
        {new Date(post.date).toLocaleDateString(undefined, {
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </div>
      <h1 className={styles.edTitle}>{post.title}</h1>
      <div className={styles.edBody}>
        {post.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
