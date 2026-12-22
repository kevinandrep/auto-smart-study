import { LessonStatusScene } from "@/scenes/lesson/lesson-status.scene";

export default function LoadingLesson() {
  return (
    <LessonStatusScene title="Cargando tema" message="Estamos preparando la explicación y las actividades.">
      <p role="status">Cargando contenido…</p>
    </LessonStatusScene>
  );
}
