import type { LessonActivity } from "./lesson.types";
import { ExerciseCard } from "./exercise-card";
import { MarkdownContent } from "./markdown-content";
import styles from "./lesson-practice.module.css";

type LessonPracticeProps = {
  id: string;
  title: string;
  lessonKey: string;
  activities: LessonActivity[];
  reading?: string;
};

export function LessonPractice({ id, title, lessonKey, activities, reading }: LessonPracticeProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.practice}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>Puedes escribir tu respuesta, pedir una pista o consultar la solución. Practica las veces que necesites.</p>
      {reading ? (
        <details className={styles.reference}>
          <summary>Consultar el texto de lectura</summary>
          <MarkdownContent content={reading} />
        </details>
      ) : null}
      {activities.map((activity, index) => (
        <ExerciseCard
          key={`${lessonKey}-${activity.id}`}
          number={index + 1}
          options={activity.options}
          question={<MarkdownContent content={activity.prompt} />}
          hint={<MarkdownContent content={activity.hint} />}
          solution={<MarkdownContent content={activity.solution} />}
        />
      ))}
    </section>
  );
}
