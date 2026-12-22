# Plataforma educativa por temas

Proyecto de portafolio de Kevin para aprender mediante explicaciones y ejercicios, con contenido organizado por áreas curriculares de secundaria de Perú.

## Estado actual

Preparación documental terminada. La aplicación todavía no está inicializada: no hay dependencias, comandos de ejecución, base de datos ni autenticación configurados.

Esta entrega incluye las [instrucciones del proyecto](AGENTS.md), la [hoja de ruta](docs/roadmap.md) y las exclusiones de Git. Cada etapa posterior requiere la validación de Kevin antes de comenzar.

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

El alcance del proyecto es secundaria. El primer grado, los temas y la relación concreta con las competencias del currículo están pendientes de definición.

## Tecnología prevista

| Necesidad | Elección prevista |
| --- | --- |
| Aplicación | Next.js, React y TypeScript |
| Estilos | CSS Modules |
| Datos | Supabase |
| Autenticación | Google mediante Supabase Auth |
| Arquitectura | Rutas en `src/app`, escenas en `src/scenes`, funcionalidades en `src/pods` y elementos reutilizados en `src/shared` |

Estas carpetas todavía no existen. Las versiones, el gestor de paquetes y los comandos se documentarán al inicializar la aplicación.

## Decisiones pendientes

- Nombre público e identidad visual del producto.
- Primer grado, áreas, temas y contenido de muestra.
- Formato de autoría y almacenamiento del contenido.
- Tipos de ejercicios, evaluación, cálculo del progreso y concesión de logros.
- Alcance de navegación sin cuenta y detalles del acceso con Google.
- Esquema de datos, APIs, alojamiento y despliegue.

Las skills `caveman`, `frontend-design`, `web-design-guidelines`, `vercel-react-best-practices` y `webapp-testing` ya están disponibles en el entorno de Kevin. Sus criterios de uso están en `AGENTS.md`.
