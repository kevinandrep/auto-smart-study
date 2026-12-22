import assert from "node:assert/strict";
import test from "node:test";
import { lessonHref, subjects } from "../src/pods/lessons/lesson-catalog.ts";

const appURL = new URL(process.env.TEMA_APP_URL ?? "http://127.0.0.1:3000");

async function getPage(path) {
  const response = await fetch(new URL(path, appURL));
  return { status: response.status, html: await response.text() };
}

test("La portada ofrece enlaces a las cuatro lecciones", async () => {
  const { status, html } = await getPage("/");
  assert.equal(status, 200);
  for (const subject of subjects) {
    for (const lesson of subject.lessons) {
      assert.ok(html.includes(`href="${lessonHref(subject.id, lesson.slug)}"`));
    }
  }
});

for (const subject of subjects) {
  for (const lesson of subject.lessons) {
    test(`La URL de ${lesson.slug} presenta lectura, práctica y ayudas cerradas`, async () => {
      const { status, html } = await getPage(lessonHref(subject.id, lesson.slug));
      assert.equal(status, 200);
      assert.ok(html.includes(lesson.title));
      assert.equal([...html.matchAll(/<textarea\b/g)].length, 5);
      assert.equal([...html.matchAll(/<summary>Ver pista<\/summary>/g)].length, 5);
      assert.equal([...html.matchAll(/<summary>Ver solución<\/summary>/g)].length, 5);
      assert.ok(!/<details\b[^>]*\sopen(?:[\s=>])/.test(html), "Las ayudas deben comenzar cerradas.");
      assert.equal([...html.matchAll(/<input\b[^>]*type="radio"/g)].length, subject.id === "comunicacion" ? 6 : 0);
      assert.ok(/aria-current="page"/.test(html), "El temario debe señalar el tema activo.");
      assert.ok(!/href="[^"\s]*\.md(?:["#])/.test(html), "Los enlaces deben apuntar a páginas de la aplicación.");
      assert.ok(!/<h2[^>]*>Orientaciones y soluciones<\/h2>/.test(html), "Las claves deben estar en las ayudas de cada ejercicio.");
    });
  }
}

for (const path of [
  "/cursos/1-secundaria/matematica/tema-inexistente",
  "/cursos/1-secundaria/otra-area/numeros-enteros",
  "/cursos/2-secundaria/matematica/numeros-enteros",
]) {
  test(`La dirección desconocida ${path} devuelve 404 en español`, async () => {
    const { status, html } = await getPage(path);
    assert.equal(status, 404);
    assert.ok(html.includes("No encontramos este tema"), "La página 404 debe explicar el problema en español.");
    assert.ok(/href="\/"/.test(html), "La página 404 debe ofrecer un enlace a las asignaturas.");
  });
}
