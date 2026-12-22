# Hoja de ruta

La descripción y el stack están en [README.md](../README.md); las reglas de trabajo están en [AGENTS.md](../AGENTS.md).

## Estado actual

Etapa 3 implementada, en revisión. Las cuatro lecciones se pueden abrir desde la portada y desde su URL, con temario y práctica. La automatización visual sigue limitada por el entorno.

## Completadas

- Etapa 0: instrucciones, presentación, hoja de ruta y `.gitignore` entregados y revisados.
- Etapa 1: cuatro lecciones y propuesta visual aceptadas como base para inicializar la aplicación; material en la [propuesta del piloto](piloto.md).
- Etapa 2: base técnica y selector de tema revisados por Kevin; tipos, lint, compilación y servidor de producción verificados.

## En revisión: etapa 3. Recorrido educativo

- Entregado: enlaces a los cuatro temas, páginas de lectura, temario lateral y desplegable en móvil, navegación anterior/siguiente y estados de carga, error y tema inexistente.
- Contenido: Markdown como fuente única; 20 actividades con campos de respuesta, pistas y soluciones a petición y reintentos libres. La [guía de autoría](contenido.md) describe el formato.
- Verificado: tipos, lint, 12 pruebas del contenido, compilación de las cuatro páginas y ocho pruebas HTTP de rutas y respuestas 404.
- Pendiente: revisión de Kevin del recorrido, el uso por teclado y la distribución en móvil. La automatización de Chromium continúa bloqueada; los límites y pendientes técnicos heredados están en el [README](../README.md#particularidades-del-entorno-de-validación).

**Criterio de cierre:** recorrido educativo revisado por Kevin antes de iniciar autenticación y progreso persistente.

## Etapas futuras

Todas están pendientes. Su detalle se concretará al abordarlas.

| Etapa | Entregable y criterio de cierre |
| --- | --- |
| 4. Autenticación y progreso | Definir acceso sin cuenta, finalización de temas y esquema de datos. Integrar sesión de Google y progreso persistente, migraciones, RLS y `.env.example`. Verificar cierre de sesión, errores, reanudación y aislamiento entre usuarios. |
| 5. Ejercicios y logros | Acordar tipos de ejercicios, retroalimentación, evaluación, reintentos y concesión de logros. Conectarlos al progreso y comprobar aciertos, errores, recarga y ausencia de resultados o logros duplicados. |
| 6. Ampliación y portafolio | Añadir contenido por lotes con fuentes revisadas; comprobar accesibilidad, flujos y rendimiento con mediciones. Preparar la demostración y acordar alojamiento y autorización de despliegue. |
