export const pilotGrade = {
  slug: "1-secundaria",
  label: "1.º de secundaria",
};

export const subjects = [
  {
    id: "matematica",
    title: "Matemática",
    description:
      "Entiende los números, representa cambios y explica cómo llegas a una respuesta.",
    lessons: [
      {
        slug: "numeros-enteros",
        title: "Números enteros y recta numérica",
        file: "matematica-01-enteros.md",
      },
      {
        slug: "suma-y-resta-de-enteros",
        title: "Suma y resta de números enteros",
        file: "matematica-02-suma-resta.md",
      },
    ],
  },
  {
    id: "comunicacion",
    title: "Comunicación",
    description:
      "Encuentra lo importante de un texto y descubre lo que sus pistas permiten deducir.",
    lessons: [
      {
        slug: "tema-e-idea-principal",
        title: "Tema e idea principal de un texto",
        file: "comunicacion-01-tema-idea-principal.md",
      },
      {
        slug: "inferencias",
        title: "Inferencias: descubrir información implícita",
        file: "comunicacion-02-inferencias.md",
      },
    ],
  },
] as const;

export type SubjectId = (typeof subjects)[number]["id"];
export type LessonReference = {
  subject: SubjectId;
  subjectTitle: string;
  slug: string;
  title: string;
  file: string;
};

export function lessonHref(subject: string, slug: string) {
  return `/cursos/${pilotGrade.slug}/${subject}/${slug}`;
}

export function findLesson(grade: string, subjectId: string, slug: string) {
  if (grade !== pilotGrade.slug) return undefined;
  const subject = subjects.find((item) => item.id === subjectId);
  const lesson = subject?.lessons.find((item) => item.slug === slug);
  if (!subject || !lesson) return undefined;
  return { ...lesson, subject: subject.id, subjectTitle: subject.title };
}

export function lessonLinkFromFile(file: string) {
  for (const subject of subjects) {
    const lesson = subject.lessons.find((item) => item.file === file);
    if (lesson) return lessonHref(subject.id, lesson.slug);
  }
  return undefined;
}
