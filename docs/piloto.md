# Propuesta del piloto

## Decisiones confirmadas

Matemática y Comunicación de 1.º de secundaria, con dos temas por área. El enfoque combina aprendizaje desde cero y refuerzo. Kevin aprobó los temas, las pistas y soluciones a petición, los reintentos libres y los temas visuales claro y oscuro.

Esta propuesta se aceptó como base para iniciar la aplicación. El nombre Tema permanece provisional.

## Contenido de muestra

Leer los temas en el orden propuesto dentro de cada área, con navegación libre entre ellos.

| Área | Lección |
| --- | --- |
| Matemática | [1. Números enteros y recta numérica](lecciones/matematica-01-enteros.md) |
| Matemática | [2. Suma y resta de números enteros](lecciones/matematica-02-suma-resta.md) |
| Comunicación | [1. Tema e idea principal](lecciones/comunicacion-01-tema-idea-principal.md) |
| Comunicación | [2. Inferencias](lecciones/comunicacion-02-inferencias.md) |

Cada lección contiene una situación inicial, explicación, ejemplo resuelto, dos actividades guiadas, tres de refuerzo, pistas, claves razonadas y una reflexión final. Los textos de lectura y ejercicios son originales. Las respuestas abiertas incluyen criterios y formulaciones posibles, sin exigir coincidencia literal con el modelo.

Estos archivos son la fuente de autoría de la aplicación. Enunciados, pistas y soluciones se presentan por separado siguiendo la [guía de contenido](contenido.md).

## Referencia curricular

Fuentes consultadas el 22 de diciembre de 2026:

- Matemática: competencia **Resuelve problemas de cantidad**. Los desempeños de primer grado incluyen interpretar enteros según el contexto y representar operaciones. Las dos lecciones introducen la comparación y los cambios con enteros. [MINEDU, página 151](https://www.minedu.gob.pe/curriculo/pdf/programa-curricular-educacion-secundaria.pdf#page=151).
- Comunicación: competencia **Lee diversos tipos de textos escritos en lengua materna**. Los desempeños de primer grado incluyen localizar información, explicar el tema y establecer deducciones. Las lecciones trabajan la comprensión y justificación a partir de pistas. [MINEDU, página 101](https://www.minedu.gob.pe/curriculo/pdf/programa-curricular-educacion-secundaria.pdf#page=101).

Es una secuencia introductoria propia. La cobertura de estas competencias es parcial: se comienza con textos breves y situaciones sencillas; los textos más complejos y las demás competencias se incorporarán en ampliaciones.

## Ayuda durante la práctica

- Mostrar el enunciado y permitir responder antes de consultar ayudas. Mantener disponibles «Ver pista» y «Ver solución», sin exigir un error previo.
- Mostrar la solución solo cuando se solicite; nunca revelarla automáticamente por un error. Explicar el razonamiento y permitir volver a intentar sin límite.
- Para un error, indicar una acción concreta: «Ubica ambos números y compara sus posiciones». Mantener la respuesta visible para poder revisarla.
- En preguntas abiertas, ofrecer criterios y una respuesta orientativa a petición. Su evaluación automática, las puntuaciones y las reglas de progreso se definirán en las etapas correspondientes.

## Dirección visual propuesta

**Nombre provisional:** Tema. El foco visual será el trabajo con el contenido: una columna de lectura tranquila, margen de asignatura y ayudas junto al ejercicio. La entrada mostrará las áreas y sus temas, con acciones «Empezar» o «Abrir tema».

La estructura de referencia es temario lateral y lectura central. Las listas y los márgenes organizarán la información; reservar recuadros para ejemplos y práctica. Evitar decoración que compita con el texto.

### Color y tipografía

Usar los mismos roles en ambos temas:

| Rol | Claro | Oscuro |
| --- | --- | --- |
| Fondo | `#F1F5F9` | `#111827` |
| Superficie de lectura | `#FFFFFF` | `#1F2937` |
| Texto principal | `#162B3A` | `#F1F5F9` |
| Acento de Matemática | `#1E40AF` | `#93C5FD` |
| Acento de Comunicación | `#9D174D` | `#F9A8D4` |
| Confirmación y refuerzo | `#166534` | `#86EFAC` |

Para botones con fondo de acento, usar texto blanco en claro y el color de fondo oscuro como texto en oscuro. Conservar etiquetas e iconos para que el significado no dependa solo del color.

Los contrastes calculados para texto y acentos sobre ambos fondos tienen un mínimo de 6,51:1. La revisión de controles, foco y estados se realizará sobre la interfaz implementada.

Proponer **Atkinson Hyperlegible** para interfaz y lectura, con Arial y sans-serif como respaldo. Usar cuerpo de 18 px, navegación de 16 px, secciones de 24 px y títulos de 32 px; pesos regular y negrita. Alinear a la izquierda, limitar la lectura a unos 68 caracteres por línea y usar interlineado de 1,65. [Fuente tipográfica](https://www.brailleinstitute.org/freefont/).

### Distribución y recorrido

**Escritorio, desde 1024 px:** temario de 264 px, separación de 40 px y contenido de hasta 720 px, adaptados al ancho disponible. Mantener un desplazamiento de página y el temario visible cuando haya espacio.

```text
Tema       Asignaturas             [Sistema / Claro / Oscuro]

Temario                       Lectura
--------------------------    ------------------------------------
Matematica, 1.o                Numeros enteros y recta numerica
> Enteros                     Que aprenderas
  Suma y resta                Situacion inicial y explicacion
                              Ejemplo resuelto
                              Practica: respuesta
                              [Ver pista] [Ver solucion]
                              [Volver a intentar]
                              Refuerzo y siguiente tema
```

**Móvil y tableta, por debajo de 1024 px:** una columna, márgenes de al menos 16 px y temario desplegable dentro de la página. El bloque de lectura precede a la práctica; las acciones se ajustan en varias líneas si hace falta.

```text
Tema                         [Claro]
[Asignaturas]
Matematica, 1.o
[Mostrar temario]
------------------------------------
Numeros enteros y recta numerica
Explicacion y ejemplo
Practica: respuesta
[Ver pista] [Ver solucion]
[Volver a intentar]
Refuerzo y siguiente tema
```

Recorrido: elegir área y grado, abrir tema, leer, practicar y continuar al siguiente tema. En Comunicación, mantener el texto de lectura disponible junto a la actividad para volver a las pistas. El piloto inicial se puede explorar sin cuenta; los datos persistentes y logros pertenecen a etapas posteriores.

**Preferencia de tema propuesta:** seguir el sistema al entrar y ofrecer «Sistema», «Claro» y «Oscuro». Conservar localmente la elección explícita; en modo sistema, responder a sus cambios. En la implementación, evitar un destello del tema equivocado al cargar.

### Estados y accesibilidad previstos

- Carga: «Cargando tema…», conservando la estructura de lectura.
- Área sin contenido: «Todavía no hay temas disponibles en esta área» y una acción para volver al catálogo.
- Tema inexistente: explicar que no se encontró y ofrecer volver al temario.
- Fallo de carga: «No pudimos cargar el tema» y «Reintentar».
- Ayuda abierta: mantenerla junto al ejercicio y permitir cerrarla; al reintentar, conservar las ayudas abiertas por el estudiante.
- Navegación por teclado, foco visible, controles con nombre y zonas táctiles de al menos 44 px. Las ayudas deben anunciar su estado abierto o cerrado.
- Presentar la recta numérica con explicación textual equivalente. Permitir ampliar el texto sin perder acciones ni contenido y respetar movimiento reducido.

