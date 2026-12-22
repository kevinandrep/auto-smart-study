import Link from "next/link";
import { lessonHref, subjects } from "./lesson-catalog";
import styles from "./lesson-toc.module.css";

export function LessonToc({ subject, slug }: { subject: string; slug: string }) {
  return (
    <nav aria-label="Temario" className={styles.navigation}>
      <Link href="/" className={styles.back}>Todas las asignaturas</Link>
      {subjects.map((group) => (
        <section key={group.id} data-subject={group.id} className={styles.group}>
          <h2>{group.title}</h2>
          <ol>
            {group.lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={lessonHref(group.id, lesson.slug)}
                  aria-current={subject === group.id && slug === lesson.slug ? "page" : undefined}
                >
                  {lesson.title}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </nav>
  );
}
