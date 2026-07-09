"use client";

import { useThemeStyle } from "@/lib/theme";
import styles from "./theme-toggle.module.css";

export function ThemeToggle() {
  const { style, setStyle } = useThemeStyle();

  return (
    <div className={styles.toggle} role="group" aria-label="Site style">
      <button
        type="button"
        className={styles.option}
        aria-pressed={style === "terminal"}
        onClick={() => setStyle("terminal")}
        title="Terminal style"
      >
        {">_"}
      </button>
      <button
        type="button"
        className={styles.option}
        aria-pressed={style === "editorial"}
        onClick={() => setStyle("editorial")}
        title="Editorial style"
      >
        Aa
      </button>
    </div>
  );
}
