import type { ReactNode } from "react";
import { SiteHeader } from "@/shared/components/site-header/site-header";
import { ThemeSwitcher } from "@/pods/theme/theme-switcher";
import styles from "./lesson-status.module.css";

export function LessonStatusScene({ title, message, children }: { title: string; message: string; children?: ReactNode }) {
  return (
    <>
      <SiteHeader actions={<ThemeSwitcher />} />
      <main id="contenido" tabIndex={-1} className={styles.message}>
        <h1>{title}</h1>
        <p>{message}</p>
        <div className={styles.actions}>{children}</div>
      </main>
    </>
  );
}
