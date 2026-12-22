import Link from "next/link";
import { lessonHref, subjects } from "@/pods/lessons/lesson-catalog";
import type { LessonReference } from "@/pods/lessons/lesson-catalog";
import type { LessonContent } from "@/pods/lessons/lesson.types";
import { LessonToc } from "@/pods/lessons/lesson-toc";
import { LessonPractice } from "@/pods/lessons/lesson-practice";
import { MarkdownContent } from "@/pods/lessons/markdown-content";
import { ThemeSwitcher } from "@/pods/theme/theme-switcher";
import { SiteHeader } from "@/shared/components/site-header/site-header";
import styles from "./lesson.module.css";

export function LessonScene({ lesson }: { lesson: LessonReference & { content: LessonContent } }) {
  const group = subjects.find((subject) => subject.id === lesson.subject)!;
  const index = group.lessons.findIndex((item) => item.slug === lesson.slug);
  const previous = group.lessons[index - 1];
  const next = group.lessons[index + 1];
  const lessonKey = `${lesson.subject}-${lesson.slug}`;

  return (
    <>
      <SiteHeader actions={<ThemeSwitcher />} />
      <div className={styles.workspace} data-subject={lesson.subject}>
        <aside className={styles.desktopToc}>
          <LessonToc subject={lesson.subject} slug={lesson.slug} />
        </aside>
        <main id="contenido" tabIndex={-1} className={styles.content}>
          <details className={styles.mobileToc}>
            <summary>Mostrar temario</summary>
            <LessonToc subject={lesson.subject} slug={lesson.slug} />
          </details>

          <article>
            <header className={styles.introduction}>
              <Link href={`/#${lesson.subject}`} className={styles.subject}>{lesson.subjectTitle}</Link>
              <h1>{lesson.content.title}</h1>
              <nav aria-label="Secciones del tema" className={styles.sections}>
                <a href="#explicacion">Explicación</a>
                <a href="#practica">Práctica guiada</a>
                <a href="#refuerzo">Refuerzo</a>
                <a href="#cierre">Para cerrar</a>
              </nav>
            </header>

            <div id="explicacion">
              {lesson.content.sections.map((section, sectionIndex) => (
                <section key={section.title} aria-labelledby={`section-${sectionIndex}`} className={styles.section}>
                  <h2 id={`section-${sectionIndex}`}>{section.title}</h2>
                  <MarkdownContent content={section.content} />
                </section>
              ))}
            </div>

            <LessonPractice id="practica" title="Práctica guiada" lessonKey={lessonKey} activities={lesson.content.guided} reading={lesson.content.reading} />
            <LessonPractice id="refuerzo" title="Refuerzo" lessonKey={lessonKey} activities={lesson.content.reinforcement} reading={lesson.content.reading} />

            <section id="cierre" className={styles.section}>
              <h2>Para cerrar</h2>
              <MarkdownContent content={lesson.content.closing} />
              {lesson.content.guidance ? (
                <details className={styles.guidance}>
                  <summary>Orientaciones para revisar tus respuestas</summary>
                  <MarkdownContent content={lesson.content.guidance} />
                </details>
              ) : null}
            </section>

            <nav aria-label="Continuar aprendiendo" className={styles.pagination}>
              {previous ? <Link href={lessonHref(group.id, previous.slug)}>Anterior: {previous.title}</Link> : <Link href="/">Volver a las asignaturas</Link>}
              {next ? <Link href={lessonHref(group.id, next.slug)}>Siguiente: {next.title}</Link> : <Link href="/">Explorar otra asignatura</Link>}
            </nav>
          </article>
        </main>
      </div>
    </>
  );
}
