"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import styles from "./theme-switcher.module.css";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  return (
    <label className={styles.control}>
      <span className={styles.label}>Aspecto</span>
      <select
        className={styles.select}
        aria-label="Tema de la interfaz"
        value={hydrated ? (theme ?? "system") : "system"}
        disabled={!hydrated}
        onChange={(event) => setTheme(event.target.value)}
      >
        <option value="system">Sistema</option>
        <option value="light">Claro</option>
        <option value="dark">Oscuro</option>
      </select>
    </label>
  );
}
