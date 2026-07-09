// TODO: replace with your own posts.
export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "notes-on-rebuilding-this-site",
    title: "Notes on rebuilding this site",
    date: "2026-07-09",
    excerpt:
      "Why I rewrote this site from scratch, and the one indulgence I let myself keep.",
    body: [
      "I rebuilt this site because the old one hadn't been touched in years and had drifted out of date with itself — an old framework version, content that no longer matched what I was actually working on, and no way to change one without touching the other.",
      "The new version keeps things intentionally small: a handful of routes, content that lives in plain files instead of a database, and a build that finishes before I've looked away from the terminal.",
      "The one indulgence is the style toggle in the header — the whole site can switch between a terminal-inspired look and a quieter editorial one. Small detail, but it was fun to build, and it's a better test of a design system than picking just one look ever would have been.",
    ],
  },
  {
    slug: "a-smaller-way-to-think-about-caching",
    title: "A smaller way to think about caching",
    date: "2026-03-14",
    excerpt:
      "Most caching bugs come from forgetting what a cache actually is: a bet, not a database.",
    body: [
      "Most caching bugs I've hit come from treating the cache as a second source of truth instead of what it actually is: a bet that something won't change before you look at it again.",
      "Once I started naming that bet explicitly — what's the key, what invalidates it, how wrong can the answer be before it matters — a lot of the usual problems stopped happening. Stale data stopped being a mystery and became a missing invalidation rule I could point to.",
      "It also made caches easier to delete. If you can't say what the bet was, you probably can't say whether it's still worth making.",
    ],
  },
  {
    slug: "what-i-learned-shipping-a-cli-tool",
    title: "What I learned shipping a CLI tool",
    date: "2026-01-22",
    excerpt:
      "Command-line tools have a much less forgiving audience than most software.",
    body: [
      "Shipping a CLI tool taught me that command-line users have a much less forgiving audience than most software gets. A slow start-up time or a confusing flag name gets noticed immediately, because the whole point of a CLI is that it gets out of the way.",
      "The biggest improvement wasn't a feature — it was deleting flags. Every option I removed made the tool easier to explain in one line, which turned out to matter more than covering one more edge case.",
      "I also learned to write error messages assuming the reader is mid-task and annoyed, not reading documentation. \"Config not found\" is worse than telling them the exact path it looked in.",
    ],
  },
];
