# Hoja de ruta

El objetivo es construir una plataforma educativa de portafolio con contenido incremental para secundaria de Perú. Las decisiones confirmadas y la referencia curricular están en [README.md](../README.md).

## Regla de avance

Cada etapa termina con entregables revisables, comprobaciones realizadas y pendientes. Detenerse y esperar la validación de Kevin antes de iniciar la siguiente. Los detalles de las etapas futuras se concretarán al abordarlas.

## Etapa 0. Preparación documental

**Estado:** completada. La siguiente etapa espera validación de Kevin.

- Entregar `AGENTS.md`, `README.md`, esta hoja de ruta y `.gitignore`.
- Registrar el alcance, el stack previsto, la arquitectura con pods y escenas y el uso de las skills existentes.
- Revisar enlaces locales, consistencia documental y exclusiones de archivos locales y secretos.

**Criterio de cierre:** documentos coherentes, decisiones pendientes visibles y ninguna aplicación o servicio inicializado.

## Etapa 1. Primer contenido y dirección visual

**Estado:** pendiente.

- Elegir con Kevin el primer grado, las áreas y un conjunto pequeño de temas para el recorrido inicial.
- Contrastar nombres, competencias y adecuación del contenido con el programa del MINEDU. Registrar las fuentes de cada contenido incorporado.
- Definir identidad, tipografía, colores y distribución para escritorio y móvil con `frontend-design`.
- Presentar el recorrido desde la selección de un tema hasta su explicación y práctica, incluyendo estados vacíos y de error.

**Criterio de cierre:** contenido de muestra y propuesta visual aprobados, con suficiente detalle para implementar las primeras pantallas.

## Etapa 2. Base técnica

**Estado:** pendiente.

- Elegir versiones compatibles y gestor de paquetes; inicializar Next.js, React, TypeScript y CSS Modules.
- Crear la estructura `src/app`, `src/scenes` y `src/pods`. Añadir elementos compartidos cuando aparezca reutilización.
- Configurar estilos base, tokens visuales y comprobaciones de tipos, lint y compilación.
- Actualizar el README con requisitos y comandos reales de instalación, desarrollo y validación.

**Criterio de cierre:** aplicación mínima ejecutable y comprobaciones configuradas aprobadas, sin dependencias ajenas a esta etapa.

## Etapa 3. Recorrido educativo con contenido de muestra

**Estado:** pendiente.

- Elegir el formato de autoría y almacenamiento antes de implementar el contenido.
- Construir selección por área, grado y tema, temario lateral y explicación central con el contenido aprobado.
- Incorporar las actividades de muestra acordadas; reservar la evaluación y persistencia para sus etapas correspondientes.
- Verificar navegación, URL directa de un tema, contenido inexistente, estados vacíos, teclado y adaptación a móvil.

**Criterio de cierre:** un recorrido educativo completo se puede explorar en escritorio y móvil sin depender de una cuenta.

## Etapa 4. Autenticación y progreso

**Estado:** pendiente.

- Definir qué acciones requieren cuenta y qué significa completar un tema; concretar el esquema necesario.
- Integrar Supabase y el acceso con Google, con manejo de sesión, cierre y errores de autenticación.
- Persistir el progreso por usuario y permitir reanudarlo. Configurar migraciones y políticas RLS para los datos personales.
- Documentar variables necesarias mediante un futuro `.env.example` sin valores secretos.

**Criterio de cierre:** el progreso persiste tras volver a entrar y las pruebas verifican que un usuario no puede acceder al progreso de otro.

## Etapa 5. Ejercicios evaluables y logros

**Estado:** pendiente.

- Acordar tipos de ejercicios, retroalimentación, reintentos y reglas de evaluación y logros.
- Implementar los ejercicios acordados y conectarlos con el progreso de cada usuario.
- Evitar duplicados al registrar resultados o conceder logros.
- Probar respuestas correctas e incorrectas, reintentos, recarga y concesión única de logros.

**Criterio de cierre:** completar el recorrido produce resultados, progreso y logros coherentes con las reglas aprobadas.

## Etapa 6. Ampliación y presentación del portafolio

**Estado:** pendiente.

- Añadir temas y áreas por lotes revisables, verificando fuentes y coherencia curricular.
- Revisar accesibilidad e interacción con `web-design-guidelines` y los flujos con `webapp-testing`.
- Revisar rendimiento con `vercel-react-best-practices`, usando mediciones de la aplicación.
- Preparar documentación de demostración y una propuesta de alojamiento. Publicar o desplegar solo con autorización aplicable.

**Criterio de cierre por lote:** contenido revisado, flujos afectados comprobados y documentación acorde con lo entregado.

## Límites actuales

No están definidos el primer grado, los temas piloto, las versiones, el formato del contenido, el esquema de datos, las APIs ni las reglas de evaluación. Esta preparación no configura servicios externos, credenciales ni despliegues.
