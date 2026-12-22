import Link from "next/link";
import styles from "./subject-preview.module.css";

type SubjectPreviewProps = {
  subject: "matematica" | "comunicacion";
  title: string;
  description: string;
  topics: readonly { title: string; href: string }[];
};

export function SubjectPreview({
  subject,
  title,
  description,
  topics,
}: SubjectPreviewProps) {
  const headingId = `${subject}-titulo`;

  return (
    <section
      id={subject}
      aria-labelledby={headingId}
      data-subject={subject}
      className={styles.subject}
    >
      <div className={styles.heading}>
        <span className={styles.icon} aria-hidden="true">
          {subject === "matematica" ? (
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M4 19h24M9 15v8M16 11v12M23 15v8" />
              <circle cx="16" cy="7" r="2" />
            </svg>
          ) : (
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M7 7h18M7 13h18M7 19h11M7 25h15" />
            </svg>
          )}
        </span>
        <div>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
        </div>
      </div>

      <ol className={styles.topics}>
        {topics.map((topic) => (
          <li key={topic.href}><Link href={topic.href}>{topic.title}</Link></li>
        ))}
      </ol>
      {topics[0] ? (
        <Link href={topics[0].href} className={styles.start}>Empezar {title}</Link>
      ) : (
        <p className={styles.description}>Todavía no hay temas disponibles en esta área.</p>
      )}
    </section>
  );
}
