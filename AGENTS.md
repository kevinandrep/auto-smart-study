# Instrucciones del proyecto

Estas reglas complementan las preferencias globales de Kevin y concretan el trabajo en este proyecto.

## Contexto y trabajo por etapas

- Consultar [README.md](README.md) para el alcance, el stack y las referencias del producto cuando la tarea lo requiera.
- Consultar [docs/roadmap.md](docs/roadmap.md) al iniciar o cambiar de etapa, o cuando sea necesario confirmar el estado. En tareas puntuales, leer solo las secciones pertinentes si el contexto disponible no basta.
- Completar la etapa autorizada y detenerse para la validación de Kevin antes de comenzar la siguiente. Una instrucción posterior puede modificar ese alcance.
- Actualizar el roadmap al cambiar el estado, los pendientes o la secuencia. Detallar la etapa en curso o la próxima por validar, resumir las futuras y reducir cada etapa completada a una línea con su resultado.
- Mantener cada información en su documento: producto y stack en el README, reglas de trabajo aquí, estado y decisiones pendientes en el roadmap. Registrar decisiones aceptadas sin presentarlas como recomendaciones ni duplicar su detalle.

## Arquitectura

- Ubicar rutas y layouts en `src/app`, composición de pantallas en `src/scenes` y funcionalidades con su lógica en `src/pods`.
- Mantener `app` como capa de entrada y las escenas como composición de pods. Los pods no deben importar escenas ni rutas.
- Extraer a `src/shared` solo elementos reutilizados. No anticipar abstracciones, librerías ni capas sin una necesidad concreta.
- Mantener estilos junto a sus componentes mediante CSS Modules; reservar los estilos globales para la base visual y los tokens comunes.
- Mantener secretos fuera del repositorio y del código del navegador. Al integrar Supabase, comprobar autorización en servidor y políticas RLS para los datos de cada usuario.

## Uso de skills

Las siguientes skills están disponibles en el entorno de Kevin:

- `caveman`: mantener el chat breve en español; escribir archivos y código con lenguaje completo.
- `frontend-design`: definir la dirección visual y diseñar pantallas.
- `web-design-guidelines`: revisar accesibilidad e interacción de una interfaz existente.
- `vercel-react-best-practices`: implementar o revisar React y Next.js según las versiones del proyecto.
- `webapp-testing`: verificar flujos en el navegador cuando exista la aplicación.

Leer solo las skills y referencias pertinentes a la tarea. Si una skill no está disponible en otro entorno, informar la limitación sin reinstalarla automáticamente ni bloquear trabajo independiente.

## Validación y entrega

- Para documentación, revisar coherencia, enlaces relativos y estado declarado. No añadir pruebas automatizadas que solo reproduzcan el texto.
- Ejecutar comprobaciones proporcionales con los comandos reales del proyecto y documentarlos en el README después de verificarlos.
- Incluir navegación con teclado, foco visible, legibilidad, adaptación a móvil y movimiento reducido en la revisión de las pantallas.
- Entregar un resumen breve de cambios, verificaciones realizadas, limitaciones y pendientes. No afirmar comprobaciones que no se hayan ejecutado.
