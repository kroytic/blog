import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects-view";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return <ProjectsView projects={projects} />;
}
