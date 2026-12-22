# Instrucciones del proyecto

Estas reglas complementan las preferencias globales de Kevin y concretan el trabajo en este proyecto.

## Producto y alcance

- Crear una plataforma educativa para el portafolio de Kevin, dirigida a estudiantes de secundaria de Perú.
- Tomar como referencia el programa curricular del MINEDU enlazado en [README.md](README.md). Organizar el contenido por área curricular, grado y tema.
- Incorporar contenidos progresivamente. No asumir que todas las áreas o todos los grados tendrán contenido desde el lanzamiento.
- Usar la organización de la academia de Midudev como referencia: temario a la izquierda, explicación en el centro, ejercicios, progreso y logros. Desarrollar una identidad visual propia y adaptar la navegación a móvil.
- Excluir vídeos de la versión inicial. Mantener como pendientes las funciones que Kevin no haya definido.

## Estado y trabajo por etapas

- La etapa inicial solo prepara instrucciones, documentación y exclusiones de Git. Todavía no existe una aplicación ejecutable.
- Consultar [docs/roadmap.md](docs/roadmap.md) antes de trabajar y mantener el estado acorde con lo realmente entregado.
- Completar la etapa autorizada y detenerse para la validación de Kevin antes de comenzar la siguiente. Una instrucción posterior puede modificar ese alcance.
- No instalar dependencias, inicializar Next.js ni configurar servicios durante la etapa de preparación.
- Registrar las decisiones aceptadas en la documentación correspondiente. No presentar recomendaciones o decisiones pendientes como requisitos confirmados.

## Stack previsto y arquitectura

- Usar Next.js, React, TypeScript y CSS Modules. Elegir versiones compatibles y gestor de paquetes al inicializar la aplicación; registrar entonces sus comandos y archivo de bloqueo.
- Usar Supabase para los datos y Supabase Auth para el acceso con Google. Configurar la integración OAuth/OpenID en su etapa correspondiente.
- Ubicar rutas y layouts en `src/app`, composición de pantallas en `src/scenes` y funcionalidades con su lógica en `src/pods`.
- Mantener `app` como capa de entrada y las escenas como composición de pods. Los pods no deben importar escenas ni rutas.
- Extraer a `src/shared` solo elementos reutilizados. No anticipar abstracciones, librerías ni capas sin una necesidad concreta.
- Mantener estilos junto a sus componentes mediante CSS Modules; reservar los estilos globales para la base visual y los tokens comunes.
- Definir almacenamiento del contenido, esquema de datos, APIs y reglas de evaluación cuando se aborde cada función.
- Mantener secretos fuera del repositorio y del código del navegador. Al integrar Supabase, comprobar autorización en servidor y políticas RLS para los datos de cada usuario.

## Uso de skills

Las siguientes skills ya están disponibles en el entorno de Kevin. Referenciarlas por nombre, sin copiar sus instrucciones ni rutas personales al repositorio.

| Skill | Cuándo usarla |
| --- | --- |
| `caveman` | Mantener el chat breve en español, conservando claridad y evidencia. Escribir archivos, código y comentarios con lenguaje completo. |
| `frontend-design` | Definir la dirección visual y diseñar pantallas según el público educativo. |
| `web-design-guidelines` | Revisar accesibilidad, navegación e interacción de una interfaz existente. |
| `vercel-react-best-practices` | Implementar o revisar React y Next.js, respetando las versiones del proyecto. |
| `webapp-testing` | Verificar en el navegador los flujos de la aplicación cuando exista. |

Leer solo las skills y referencias pertinentes a la tarea. Si una skill no está disponible en otro entorno, informar la limitación sin reinstalarla automáticamente ni bloquear trabajo independiente.

## Validación y entrega

- Para documentación, revisar coherencia, enlaces relativos, estado declarado y ausencia de credenciales. No añadir pruebas automatizadas que solo reproduzcan el texto.
- Cuando exista la aplicación, ejecutar las comprobaciones proporcionales usando los comandos reales del proyecto. Documentar los comandos después de configurarlos y verificarlos.
- Incluir navegación con teclado, foco visible, legibilidad, adaptación a móvil y movimiento reducido en la revisión de las pantallas.
- Entregar un resumen breve de archivos cambiados, verificaciones realizadas, limitaciones y pendientes. No afirmar pruebas, compilaciones o despliegues que no se hayan ejecutado.
