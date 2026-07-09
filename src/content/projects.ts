// TODO: replace with your own projects.
export type Project = {
  name: string;
  description: string;
  url?: string;
};

export const projects: Project[] = [
  {
    name: "Wireframe",
    description: "Minimal static site generator",
    url: "https://github.com/your-handle/wireframe",
  },
  {
    name: "Pockets",
    description: "CLI expense tracker",
    url: "https://github.com/your-handle/pockets",
  },
  {
    name: "Signal",
    description: "Small job queue for Node",
    url: "https://github.com/your-handle/signal",
  },
];
