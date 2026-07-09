import { HomeView } from "@/components/home-view";
import { posts } from "@/content/posts";
import { projects } from "@/content/projects";

export default function Home() {
  return <HomeView posts={posts} projects={projects} />;
}
