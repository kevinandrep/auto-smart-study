"use client";

import Link from "next/link";
import { LessonStatusScene } from "./lesson-status.scene";

export function LessonErrorScene({ reset }: { reset: () => void }) {
  return (
    <LessonStatusScene title="No pudimos cargar el tema" message="Vuelve a intentarlo o elige otro tema desde las asignaturas.">
      <button type="button" onClick={reset}>Reintentar</button>
      <Link href="/">Ver asignaturas</Link>
    </LessonStatusScene>
  );
}
