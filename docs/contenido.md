# Autoría de las lecciones

## Fuente y publicación

Las lecciones se mantienen en Markdown en `docs/lecciones`. El [catálogo](../src/pods/lessons/lesson-catalog.ts) registra el área, el título, el archivo y el identificador de cada tema. El cuerpo de la lección no se duplica en el código.

La aplicación lee únicamente archivos registrados en ese catálogo. Durante la compilación genera las páginas `/cursos/1-secundaria/{area}/{tema}`. Tras editar contenido de una versión de producción, ejecutar `npm run check` y `npm run build`, y reiniciar el servidor.

## Estructura

Utilizar como referencia [la primera lección de Matemática](lecciones/matematica-01-enteros.md):

- Un título principal `#` que coincida con el catálogo.
- Secciones `## Qué aprenderás`, `## Una situación para pensar`, `## Comprende la idea` y `## Ejemplo resuelto`.
- Una sección opcional `## Texto para practicar`, que también estará disponible para consultar durante los ejercicios.
- Secciones `## Práctica guiada` y `## Refuerzo`, con dos y tres actividades respectivamente en el piloto.
- Una sección `## Orientaciones y soluciones`, con una tabla de claves, y `## Para cerrar` con la reflexión final.

Cada actividad comienza con `**G1.**` o un identificador equivalente: `G` para práctica guiada y `R` para refuerzo. Escribir el enunciado y terminar con `Pista:` o `Pista a petición:` seguida de su ayuda. La tabla de claves debe tener una fila por identificador, sin filas repetidas ni soluciones ausentes.

Para una pregunta de selección única, añadir este marcador antes de sus opciones:

```markdown
<!-- Respuesta de opción única. -->

- A. Primera alternativa.
- B. Segunda alternativa.
```

Sin el marcador, la actividad utiliza respuesta abierta y conserva las listas del enunciado. Esto permite clasificar varias afirmaciones sin convertirlas en una pregunta de selección única.

## Presentación y práctica

Markdown se presenta como elementos de React, sin ejecutar HTML incorporado. Los enlaces entre archivos de lecciones se convierten en sus URLs de la aplicación.

Las pistas y soluciones se muestran a petición. Reiniciar un intento limpia la respuesta y la selección, y conserva las ayudas abiertas. Las respuestas se mantienen en el estado de la página; esta etapa no incorpora puntuaciones, evaluación automática ni guardado del progreso.

## Comprobaciones

`npm test` comprueba la separación del contenido, la correspondencia entre actividades y claves y los casos de contenido incompleto. Los errores de autoría detienen la compilación del tema.

Con el servidor ejecutándose, `npm run test:routes` comprueba las cuatro páginas, sus ayudas cerradas inicialmente, los enlaces y las respuestas 404. Estas comprobaciones HTTP complementan la revisión visual y de interacción en navegador.
