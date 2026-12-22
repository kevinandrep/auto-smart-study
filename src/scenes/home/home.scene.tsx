import { SubjectPreview } from "@/pods/subjects/subject-preview";
import { lessonHref, subjects } from "@/pods/lessons/lesson-catalog";
import { ThemeSwitcher } from "@/pods/theme/theme-switcher";
import { SiteHeader } from "@/shared/components/site-header/site-header";
import styles from "./home.module.css";

export function HomeScene() {
  return (
    <>
      <SiteHeader actions={<ThemeSwitcher />} />

      <div className={styles.workspace}>
        <aside className={styles.sidebar}>
          <nav aria-label="Asignaturas" className={styles.navigation}>
            <a href="#asignaturas" className={styles.navigationTitle}>
              Asignaturas
            </a>
            <a href="#matematica" className={styles.mathLink}>
              <span aria-hidden="true">+</span>
              Matemática
            </a>
            <a href="#comunicacion" className={styles.communicationLink}>
              <span aria-hidden="true">Aa</span>
              Comunicación
            </a>
          </nav>

          <div className={styles.learningNote}>
            <h2>Un paso a la vez</h2>
            <p>
              Comprender una idea lleva tiempo. Puedes volver a ella y practicar
              a tu ritmo.
            </p>
          </div>
        </aside>

        <main id="contenido" tabIndex={-1} className={styles.content}>
          <div id="asignaturas" className={styles.introduction}>
            <h1>Aprende una idea. Ponla en práctica.</h1>
            <p>
              Matemática y Comunicación desde el principio, con explicaciones
              paso a paso y espacio para volver a intentarlo.
            </p>
          </div>

          {subjects.map((subject) => (
            <SubjectPreview
              key={subject.id}
              subject={subject.id}
              title={subject.title}
              description={subject.description}
              topics={subject.lessons.map((lesson) => ({ title: lesson.title, href: lessonHref(subject.id, lesson.slug) }))}
            />
          ))}
        </main>
      </div>
    </>
  );
}
