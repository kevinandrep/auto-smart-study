import Link from "next/link";
import { LessonStatusScene } from "@/scenes/lesson/lesson-status.scene";

export default function NotFound() {
  return (
    <LessonStatusScene title="No encontramos este tema" message="Revisa la dirección o vuelve a las asignaturas para elegir un tema disponible.">
      <Link href="/">Ver asignaturas</Link>
    </LessonStatusScene>
  );
}
