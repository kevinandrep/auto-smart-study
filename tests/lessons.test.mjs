import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { parseLesson } from "../src/pods/lessons/lesson-parser.ts";
import { findLesson, lessonHref, lessonLinkFromFile, pilotGrade, subjects } from "../src/pods/lessons/lesson-catalog.ts";

const lessons = await Promise.all(subjects.flatMap((subject) => subject.lessons.map(async (lesson) => ({
  ...lesson,
  subject: subject.id,
  source: await readFile(new URL(`../docs/lecciones/${lesson.file}`, import.meta.url), "utf8"),
}))));

for (const lesson of lessons) {
  test(`El tema ${lesson.slug} conserva la explicación y sus cinco actividades`, () => {
    const content = parseLesson(lesson.source);
    assert.equal(content.title, lesson.title);
    assert.deepEqual(content.guided.map((activity) => activity.id), ["G1", "G2"]);
    assert.deepEqual(content.reinforcement.map((activity) => activity.id), ["R1", "R2", "R3"]);
    assert.ok(content.closing.length > 0);
    assert.ok(content.sections.every((section) => !["Práctica guiada", "Refuerzo", "Orientaciones y soluciones"].includes(section.title)));
    for (const activity of [...content.guided, ...content.reinforcement]) {
      assert.ok(activity.prompt.length > 0);
      assert.ok(activity.hint.length > 0);
      assert.ok(activity.solution.length > 0);
      assert.doesNotMatch(activity.prompt, /Pista(?: a petición)?:/);
    }
  });
}

test("La clasificación conserva las tres afirmaciones y una respuesta abierta", () => {
  const content = parseLesson(lessons.find((lesson) => lesson.slug === "inferencias").source);
  const activity = content.reinforcement.find((item) => item.id === "R2");
  assert.equal(activity.options.length, 0);
  assert.match(activity.prompt, /- A\./);
  assert.match(activity.prompt, /- B\./);
  assert.match(activity.prompt, /- C\./);
});

test("Solo las cuatro preguntas indicadas admiten selección única", () => {
  const activities = lessons.flatMap((lesson) => {
    const content = parseLesson(lesson.source);
    return [...content.guided, ...content.reinforcement];
  });
  const choices = activities.filter((activity) => activity.options.length > 0);
  assert.equal(choices.length, 4);
  assert.ok(choices.every((activity) => activity.options.length === 3));
  assert.ok(choices.every((activity) => !activity.prompt.includes("<!--")));
});

test("Los números y el bloque de recta numérica se conservan", () => {
  const content = parseLesson(lessons[0].source);
  assert.match(content.sections.find((section) => section.title === "Comprende la idea").content, /```text[\s\S]*-5[\s\S]*\+5[\s\S]*```/);
  assert.match(content.guided[0].solution, /−5 < −1 < 0 < \+3/);
});

test("Una pista ausente detiene la publicación del tema", () => {
  const broken = lessons[0].source.replace(/^Pista:.*\r?\n/m, "");
  assert.throws(() => parseLesson(broken), /G1 necesita pista y solución/);
});

test("Una solución ausente o repetida detiene la publicación", () => {
  const source = lessons[0].source;
  assert.throws(() => parseLesson(source.replace(/^\| G1 \|.*\r?\n/m, "")), /G1 necesita pista y solución/);
  const row = source.match(/^\| G1 \|.*$/m)[0];
  assert.throws(() => parseLesson(source.replace(row, `${row}\n${row}`)), /G1 está repetida/);
});

test("Los identificadores repetidos y los bloques sin cerrar se rechazan", () => {
  assert.throws(() => parseLesson(lessons[0].source.replace("**G2.**", "**G1.**")), /corresponder una a una/);
  assert.throws(() => parseLesson(`${lessons[0].source}\n\`\`\`text\nsin cierre`), /bloque de código sin cerrar/);
});

test("Los enlaces del catálogo apuntan a temas válidos y únicos", () => {
  const links = new Set();
  for (const lesson of lessons) {
    assert.ok(findLesson(pilotGrade.slug, lesson.subject, lesson.slug));
    const href = lessonHref(lesson.subject, lesson.slug);
    assert.equal(lessonLinkFromFile(lesson.file), href);
    links.add(href);
  }
  assert.equal(links.size, 4);
});

test("Grados, áreas y temas desconocidos no se convierten en archivos", () => {
  assert.equal(findLesson("otro-grado", "matematica", "numeros-enteros"), undefined);
  assert.equal(findLesson(pilotGrade.slug, "otra-area", "numeros-enteros"), undefined);
  assert.equal(findLesson(pilotGrade.slug, "matematica", "../../package.json"), undefined);
  assert.equal(lessonLinkFromFile("package.json"), undefined);
});
