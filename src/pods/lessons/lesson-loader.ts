import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { findLesson } from "./lesson-catalog";
import { parseLesson } from "./lesson-parser";

export const loadLesson = cache(async (grade: string, subject: string, slug: string) => {
  const reference = findLesson(grade, subject, slug);
  if (!reference) return undefined;
  const source = await readFile(
    path.join(process.cwd(), "docs", "lecciones", reference.file),
    "utf8",
  );
  const content = parseLesson(source);
  if (content.title !== reference.title) {
    throw new Error(`El título del catálogo no coincide con ${reference.file}.`);
  }
  return { ...reference, content };
});
