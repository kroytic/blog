"use client";

import Link from "next/link";
import { useThemeStyle } from "@/lib/theme";
import { site } from "@/content/site";
import type { Post } from "@/content/posts";
import type { Project } from "@/content/projects";
import styles from "./home-view.module.css";

export function HomeView({
  posts,
  projects,
}: {
  posts: Post[];
  projects: Project[];
}) {
  const { style } = useThemeStyle();
  return style === "terminal" ? (
    <TerminalHome posts={posts} projects={projects} />
  ) : (
    <EditorialHome posts={posts} projects={projects} />
  );
}

function TerminalHome({
  posts,
  projects,
}: {
  posts: Post[];
  projects: Project[];
}) {
  return (
    <div>
      <div className={styles.termPrompt}>$ whoami</div>
      <h1 className={styles.termName}>{site.name}</h1>
      <p className={styles.termRole}>{site.role.toLowerCase()}</p>

      <div className={styles.termPrompt}>$ cat bio.txt</div>
      <p className={styles.termBio}>{site.bio}</p>

      <div className={styles.termBlock}>
        <div className={styles.termPrompt}>$ ls writing/</div>
        <table className={styles.termTable}>
          <tbody>
            {posts.slice(0, 3).map((post) => (
              <tr key={post.slug}>
                <td className={styles.termDate}>{post.date}</td>
                <td>
                  <Link href={`/writing/${post.slug}`} className={styles.termRowLink}>
                    {post.slug}.md
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.termBlock}>
        <div className={styles.termPrompt}>$ ls projects/</div>
        <table className={styles.termTable}>
          <tbody>
            {projects.map((project) => (
              <tr key={project.name}>
                <td>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.termRowLink}
                    >
                      {project.name.toLowerCase()}/
                    </a>
                  ) : (
                    <span>{project.name.toLowerCase()}/</span>
                  )}
                </td>
                <td className={styles.termDate}>— {project.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.termPrompt}>
        $ <span className={styles.cursor} />
      </div>
    </div>
  );
}

function EditorialHome({
  posts,
  projects,
}: {
  posts: Post[];
  projects: Project[];
}) {
  return (
    <div>
      <h1 className={styles.edName}>{site.name}</h1>
      <p className={styles.edRole}>{site.role}</p>
      <div className={styles.edTag}>{site.availability}</div>
      <p className={styles.edBio}>{site.bio}</p>

      <h2 className={styles.edSectionTitle}>Writing</h2>
      <div className={styles.edList}>
        {posts.slice(0, 3).map((post) => (
          <Link key={post.slug} href={`/writing/${post.slug}`} className={styles.edItem}>
            <span className={styles.edItemTitle}>{post.title}</span>
            <span className={styles.edDate}>
              {new Date(post.date).toLocaleDateString(undefined, {
                month: "short",
                year: "numeric",
              })}
            </span>
          </Link>
        ))}
      </div>

      <h2 className={styles.edSectionTitle}>Projects</h2>
      <div className={styles.edList}>
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className={styles.edItem}
          >
            <span className={styles.edItemTitle}>
              {project.name}
              <span className={styles.edItemSub}>{project.description}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
