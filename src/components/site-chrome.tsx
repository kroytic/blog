"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useThemeStyle } from "@/lib/theme";
import { ThemeToggle } from "./theme-toggle";
import { SocialLinks } from "./social-links";
import { site } from "@/content/site";
import styles from "./site-chrome.module.css";

const NAV: { href: string; terminal: string; editorial: string }[] = [
  { href: "/writing", terminal: "writing", editorial: "Writing" },
  { href: "/projects", terminal: "projects", editorial: "Projects" },
];

export function SiteChrome({ children }: { children: ReactNode }) {
  const { style } = useThemeStyle();
  const isTerminal = style === "terminal";

  return (
    <div className={styles.shell}>
      {isTerminal ? (
        <div className={styles.titlebar}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.path}>
            {site.handle}@{site.handle}-site:~
          </span>
        </div>
      ) : null}

      <header className={styles.nav}>
        <Link href="/" className={styles.mark}>
          {isTerminal ? "$ cd ~" : site.name}
        </Link>
        <nav className={styles.links}>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {isTerminal ? item.terminal : item.editorial}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <SocialLinks className={styles.footerInner} />
      </footer>
    </div>
  );
}
