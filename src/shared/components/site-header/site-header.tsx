import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./site-header.module.css";

export function SiteHeader({ actions }: { actions: ReactNode }) {
  return (
    <>
      <a href="#contenido" className={styles.skipLink}>Ir al contenido</a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Tema, inicio">
          <span className={styles.mark} aria-hidden="true">T</span>
          <span>
            <span className={styles.name}>Tema</span>
            <span className={styles.grade}>1.º de secundaria</span>
          </span>
        </Link>
        {actions}
      </header>
    </>
  );
}
