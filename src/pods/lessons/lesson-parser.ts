import type { LessonActivity, LessonContent, LessonSection } from "./lesson.types";

const singleChoiceMarker = "<!-- Respuesta de opción única. -->";

function splitSections(markdown: string): LessonSection[] {
  const sections: LessonSection[] = [];
  let current: LessonSection | undefined;
  let fenced = false;

  for (const line of markdown.replace(/\r\n/g, "\n").split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const heading = !fenced ? /^## (.+)$/.exec(line) : null;
    if (heading) {
      current = { title: heading[1], content: "" };
      sections.push(current);
    } else if (current) {
      current.content += `${line}\n`;
    }
  }
  if (fenced) throw new Error("Hay un bloque de código sin cerrar en la lección.");
  return sections.map((section) => ({ ...section, content: section.content.trim() }));
}

function parseActivities(content: string, solutions: Map<string, string>) {
  const starts = [...content.matchAll(/^\*\*([GR]\d+)\.\*\*\s*/gm)];
  if (starts.length === 0) throw new Error("La sección de práctica no tiene actividades.");

  return starts.map((start, index): LessonActivity => {
    const id = start[1];
    const block = content
      .slice(start.index! + start[0].length, starts[index + 1]?.index ?? content.length)
      .trim();
    const hint = /(?:^|\n)Pista(?: a petición)?:[ \t]*([\s\S]+)$/.exec(block);
    const solution = solutions.get(id);
    if (!hint || !solution) throw new Error(`La actividad ${id} necesita pista y solución.`);

    let prompt = block.slice(0, hint.index).trim();
    const options: LessonActivity["options"] = [];
    if (prompt.includes(singleChoiceMarker)) {
      prompt = prompt.replace(singleChoiceMarker, "").replace(/^- ([A-Z])\. (.+)$/gm, (_, value: string, label: string) => {
        options.push({ value, label });
        return "";
      }).trim();
      if (options.length < 2 || new Set(options.map((option) => option.value)).size !== options.length) {
        throw new Error(`Las opciones de ${id} deben ser distintas y al menos dos.`);
      }
    }
    return { id, prompt, hint: hint[1].trim(), solution, options };
  });
}

export function parseLesson(markdown: string): LessonContent {
  const title = /^# (.+)$/m.exec(markdown)?.[1];
  if (!title) throw new Error("La lección necesita un título principal.");
  const sections = splitSections(markdown);
  if (new Set(sections.map((section) => section.title)).size !== sections.length) {
    throw new Error("Los títulos de sección deben ser únicos.");
  }
  const section = (name: string) => {
    const found = sections.find((item) => item.title === name)?.content;
    if (!found) throw new Error(`Falta la sección ${name}.`);
    return found;
  };
  for (const required of ["Qué aprenderás", "Una situación para pensar", "Comprende la idea", "Ejemplo resuelto"]) {
    section(required);
  }

  const solutionsContent = section("Orientaciones y soluciones");
  const solutions = new Map<string, string>();
  for (const row of solutionsContent.matchAll(/^\|\s*([GR]\d+)\s*\|\s*(.+?)\s*\|\s*$/gm)) {
    if (solutions.has(row[1])) throw new Error(`La solución de ${row[1]} está repetida.`);
    solutions.set(row[1], row[2]);
  }
  const guided = parseActivities(section("Práctica guiada"), solutions);
  const reinforcement = parseActivities(section("Refuerzo"), solutions);
  const activities = [...guided, ...reinforcement];
  if (new Set(activities.map((activity) => activity.id)).size !== activities.length || solutions.size !== activities.length) {
    throw new Error("Las actividades y sus soluciones deben corresponder una a una.");
  }
  if (guided.some((activity) => !activity.id.startsWith("G")) || reinforcement.some((activity) => !activity.id.startsWith("R"))) {
    throw new Error("Usa identificadores G para práctica guiada y R para refuerzo.");
  }
  const reserved = new Set(["Práctica guiada", "Refuerzo", "Orientaciones y soluciones", "Para cerrar"]);
  return {
    title,
    sections: sections.filter((item) => !reserved.has(item.title)),
    reading: sections.find((item) => item.title === "Texto para practicar")?.content,
    guided,
    reinforcement,
    guidance: solutionsContent.split("\n").filter((line) => !line.startsWith("|")).join("\n").trim(),
    closing: section("Para cerrar"),
  };
}
