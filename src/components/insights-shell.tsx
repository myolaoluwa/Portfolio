import type { ReactNode } from "react";
import styles from "./service-page.module.css";

export function InsightsShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#insights-main">
        Skip to insights
      </a>

      <main id="insights-main" className={styles.main}>
        {children}
      </main>
    </div>
  );
}
