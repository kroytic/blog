"use client";

import { useThemeStyle } from "@/lib/theme";
import type { Project } from "@/content/projects";
import styles from "./projects-view.module.css";

export function ProjectsView({ projects }: { projects: Project[] }) {
  const { style } = useThemeStyle();

  if (style === "terminal") {
    return (
      <div>
        <div className={styles.termHeading}>$ ls -la projects/</div>
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className={styles.termEntry}
          >
            <div className={styles.termEntryHead}>{project.name.toLowerCase()}/</div>
            <p className={styles.termEntryDesc}>— {project.description}</p>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1 className={styles.edHeading}>Projects</h1>
      {projects.map((project) => (
        <a
          key={project.name}
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className={styles.edEntry}
        >
          <span className={styles.edEntryTitle}>{project.name}</span>
          <span className={styles.edEntryDesc}>{project.description}</span>
        </a>
      ))}
    </div>
  );
}
