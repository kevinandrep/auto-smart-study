import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findLesson, pilotGrade, subjects } from "@/pods/lessons/lesson-catalog";
import { loadLesson } from "@/pods/lessons/lesson-loader";
import { LessonScene } from "@/scenes/lesson/lesson.scene";

type LessonRoute = { grade: string; subject: string; slug: string };
type LessonPageProps = { params: Promise<LessonRoute> };

// Solo se publican los temas registrados; las demás direcciones devuelven 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return subjects.flatMap((subject) => subject.lessons.map((lesson) => ({
    grade: pilotGrade.slug,
    subject: subject.id,
    slug: lesson.slug,
  })));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { grade, subject, slug } = await params;
  const reference = findLesson(grade, subject, slug);
  return { title: reference ? `${reference.title} | Tema` : "Tema no encontrado | Tema" };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { grade, subject, slug } = await params;
  const lesson = await loadLesson(grade, subject, slug);
  if (!lesson) notFound();
  return <LessonScene lesson={lesson} />;
}
