# Plataforma educativa por temas

Proyecto de portafolio de Kevin para aprender mediante explicaciones y ejercicios, con contenido organizado por áreas curriculares de secundaria de Perú.

## Experiencia prevista

- Temario lateral y explicación del tema en el centro, con navegación adaptable a móvil.
- Ejercicios para practicar, seguimiento del progreso y logros.
- Contenido por área curricular, grado y tema, incorporado de forma progresiva.
- Acceso con Google para las funciones que requieran una cuenta.
- Identidad visual propia, con la organización de la academia de Midudev como referencia.

La versión inicial no incluirá vídeos.

## Referencia curricular

El contenido tomará como referencia el [Programa Curricular de Educación Secundaria del MINEDU](https://repositorio.minedu.gob.pe/handle/20.500.12799/4550) y su [documento oficial](https://www.minedu.gob.pe/curriculo/pdf/programa-curricular-educacion-secundaria.pdf).

Entre las áreas de referencia están Matemática, Comunicación, Ciencias Sociales, Desarrollo Personal, Ciudadanía y Cívica, Ciencia y Tecnología y Arte y Cultura. Esta lista es ilustrativa; el catálogo y el orden de incorporación se definirán durante la preparación del contenido.

## Tecnología

| Necesidad | Elección |
| --- | --- |
| Aplicación | Next.js, React y TypeScript |
| Estilos | CSS Modules |
| Tema visual | `next-themes`, con opciones Sistema, Claro y Oscuro |
| Contenido | Markdown en el repositorio, presentado con `react-markdown` |
| Datos previstos | Supabase, en la etapa 4 |
| Autenticación prevista | Google mediante Supabase Auth, en la etapa 4 |
| Arquitectura | Pods y escenas; estructura y reglas en [AGENTS.md](AGENTS.md) |

## Desarrollo

Requiere Node.js 24.x y npm 12.x. La versión de Node usada está en [.node-version](.node-version); las dependencias exactas están en [package.json](package.json) y [package-lock.json](package-lock.json).

```sh
npm ci
npm run dev
```

Abrir [http://127.0.0.1:3000](http://127.0.0.1:3000). El estado y las próximas etapas se mantienen en la [hoja de ruta](docs/roadmap.md).

## Comprobaciones

```sh
npm run check
npm run build
npm run start
```

`check` genera los tipos de rutas y ejecuta TypeScript, ESLint y las pruebas del contenido. `build` genera la versión de producción y también verifica TypeScript; `start` la sirve localmente después de compilar.

Con el servidor en ejecución, abrir otra terminal y ejecutar `npm run test:routes` para comprobar por HTTP las páginas, los enlaces y los casos de tema inexistente. Las pruebas utilizan el mismo proceso de Node para funcionar en entornos con procesos hijos restringidos.

## Contenido y práctica

Las cuatro lecciones están en `docs/lecciones` y tienen URL propia. La [guía de autoría](docs/contenido.md) explica cómo mantener el catálogo, los textos y las actividades.

La práctica permite responder, consultar pistas y soluciones y reiniciar el intento. Las respuestas aún no se guardan entre sesiones; la evaluación automática y el progreso persistente se incorporarán en sus etapas correspondientes.

## Particularidades del entorno de validación

La red está restringida. Se verificó la instalación desde una caché local mediante:

```sh
npm ci --offline --cache .cache/npm --ignore-scripts --no-audit --no-fund
```

La carpeta `.cache` es local y está excluida de Git. En un entorno con acceso al registro, utilizar la instalación normal con `npm ci`.

El entorno actual bloquea procesos hijos con `EPERM`: `next dev` y Chromium no pudieron arrancar. La compilación y el servidor de producción sí se verificaron. `next.config.ts` utiliza hilos y la API de TypeScript para compilar sin omitir la comprobación de tipos. La revisión visual e interactiva se mantiene pendiente.

Las versiones se eligieron entre las disponibles en caché. ESLint 9 figura como fuera de soporte; queda pendiente actualizar el conjunto de herramientas compatible con Next.js y realizar la auditoría en línea.

La familia tipográfica contempla Atkinson Hyperlegible cuando esté instalada localmente, con Verdana y Arial como respaldo. Los archivos de Atkinson todavía no están incorporados al proyecto.
