# Etapa 1 — Análisis y diseño (sin código)
## SAID — App móvil React Native + Expo

> **Estado:** Etapa 1 completada en documentación (01–09). **No se ha creado código ni proyecto Expo.**  
> **Compuerta:** solo iniciar Etapa 2 cuando el usuario indique explícitamente: **“Aprobado, inicia la Etapa 2”**.  
> **Fecha de consolidación:** 2026-11-27  
> **Workspace:** `C:\Users\Janus\Desktop\SAID_MOVIL`

---

## 0. Confirmación de archivos recibidos

| Archivo | Estado | Uso en esta entrega |
|---|---:|---|
| `PAntallas_moviles.jpeg` (223.669 bytes) | Recibido, **no legible por este modelo** (no procesa entrada de imagen) | Se usa como fuente visual la **especificación detallada de la sección 5** provista en el prompt. Tokens/medidas exactas quedan como “aproximados / pendientes de extraer del Figma”. |
| `Análisis, arquitectura y diseño de una funcionalidad móvil con React Native + Expo.pdf` (3.559.367 bytes) | Recibido, **no legible por este modelo** (no procesa PDF) | Se sigue el proceso y entregables 01–09 descritos en el prompt. |
| `Del dato a la arquitectura de una aplicación móvil.pdf` (1.391.055 bytes) | Recibido, **no legible por este modelo** | Se aplica el rigor metodológico indicado: capas services→hooks→componentes, comunicación padre-hijo, diagramas, MoSCoW; sin usar materia prima ciclistas/puntos.mock.js. |
| `faces_proyecto_movil.pdf` (241.152 bytes) | Recibido, **no legible por este modelo** | Se replican formatos de fases 1–8 según lo indicado en el prompt. Para fidelidad exacta a cuadros del PDF, adjuntar capturas/texto de plantillas. |
| `SAID_COMPLETO-feature-backend.zip` (177.075 bytes) | Recibido, **inspeccionado** | Se verificaron rutas, esquemas, routers, seguridad, repositorios, servicios, SQL y `main.py`. Contrato API tomado del código real + sección 6 del prompt. |
| `Taller React Native y Expo.pdf` (5.098.239 bytes) | Recibido (extra), **no legible por este modelo** | No usado como fuente principal salvo indicación contraria. |

**Limitación importante:** no fue posible “ver” el JPEG ni leer PDFs directamente. Fuentes usadas: (a) sección 5 del prompt, (b) backend real del ZIP, (c) reglas del prompt. Todo valor visual no confirmado queda marcado como **supuesto/pendiente de Figma**.

## 0.1 Supuestos iniciales (S-01 a S-09)

| ID | Supuesto | Impacto | Cómo revertirlo |
|---|---|---|---|
| S-01 | **Categoría única** para tareas y notas (entidad `tipo_tarea`/`/api/categorias`, con color). | Resuelve 5.4-3 y G-1. | Si notas deben tener clasificación independiente, ajustar HU, modelo y pantallas. |
| S-02 | **G-2 Cambiar contraseña**: *Won’t this release* en V1; se muestra “Próximamente” o se oculta. Endpoint propuesto `PUT /api/auth/contrasena`. | Evita inventar backend. | Si se quiere en V1, diseñar con mock y tarea backend. |
| S-03 | **Tema**: preferencia local del dispositivo. V1 oscuro; toggle preparado; tema claro *Could*. | Resuelve 5.4-5 y G-3. | Si se quiere tema claro en V1, subir prioridad y agregar tokens claros. |
| S-04 | **Notificaciones en Perfil**: acceso a pantalla Notificaciones/API, no preferencias push backend. Push fuera de V1 (G-4). | Alinea con API existente. | Si se quieren preferencias push, definir brecha adicional. |
| S-05 | **Leyenda calendario** unificada: ALTA rojo, MEDIA verde, BAJA naranja. Marcadores por prioridad con indicador no solo color. | Resuelve 5.4-1 y 5.4-2. | Si color debía representar categoría, rehacer leyenda/modelo visual. |
| S-06 | **Botón “+” en Configuración**: eliminar o redirigir a “+Crear categoría”. | Resuelve 5.4-4. | Indicar si tiene otra función. |
| S-07 | **MVP V1**: estudiante autenticado; tareas CRUD+estado; dashboard; calendario; recordatorios; notificaciones API; categorías; seguimiento; perfil ver/editar; notas con mock; login/registro; estados carga/vacío/error. Fuera: admin, push, offline, adjuntos, cambio contraseña real, tema claro completo. | Define alcance y backlog. | Ajustar MoSCoW en revisión. |
| S-08 | **Conteos de Seguimiento** se calculan en dispositivo desde `GET /api/historial`. | La API no expone agregado. | Si se prefiere endpoint agregado, marcar brecha. |
| S-09 | La app móvil usa **español en UI** y conserva nombres de campos API en tipos/servicios. | Trazabilidad con backend. | Sin impacto funcional. |

## 0.2 Preguntas bloqueantes para aprobación final

1. **Categorías/Notas (5.4-3, G-1):** ¿Confirmas S-01 —una sola entidad Categoría (`/api/categorias`) para tareas y notas—?
2. **Cambiar contraseña (G-2):** ¿S-02 (*Won’t this release*) o V1 con mock + endpoint propuesto `PUT /api/auth/contrasena`?
3. **Tema claro (5.4-5):** ¿V1 solo modo oscuro con toggle local preparado (*Could*), o tema claro en V1?
4. **Alcance Notificaciones (5.4-6, G-4):** ¿V1 solo lista/gestiona notificaciones API (crear/activar/eliminar), sin push del sistema?
5. **Fuente visual exacta:** ¿Usar base 5.1 como provisional y marcar “pendiente token Figma exacto”, o puedes exportar tokens Figma (hex, fuente, espaciados, radios, tamaños)?

> Respuesta rápida sugerida: “Acepto supuestos S-01 a S-09 y usar base 5.1”.

---

## 01 · Ficha de análisis y alcance (Fase 1)

### Identificación del proyecto

| Campo | Detalle |
|---|---|
| **Nombre** | SAID — Sistema de Aprendizaje Interactivo Digital (App móvil) |
| **Tipo** | Aplicación móvil académica para gestión personal de tareas y seguimiento |
| **Programa** | SENA — Tecnólogo en Análisis y Desarrollo de Software (ADSO) |
| **Metodología** | Scrum, priorización MoSCoW |
| **Tecnología objetivo** | React Native + Expo, TypeScript, React Navigation, cliente HTTP `fetch`/Axios, `expo-secure-store` |
| **Backend existente** | FastAPI + PostgreSQL + JWT Bearer (`/api/...`) |
| **Usuario principal** | Estudiante (rol `estudiante`) |
| **Versión** | Etapa 1 — consolidado 01–09 |

### Contexto

SAID ya cuenta con una aplicación web (React + Vite + TypeScript) y un backend REST en FastAPI con PostgreSQL y autenticación JWT. Los estudiantes organizan tareas académicas, las priorizan, consultan calendario, programan avisos, revisan historial y gestionan categorías. La app móvil no reemplaza la web ni accede a la base de datos: consume el mismo backend mediante contratos HTTP existentes, con experiencia diseñada para teléfono.

### Problema

El estudiante necesita consultar y actualizar sus compromisos académicos en momentos sin computador: entre clases, en desplazamientos, antes de una entrega o al anticipar vencimientos. La web no está optimizada para interacción rápida con una mano, consulta inmediata y retroalimentación táctil. La información crítica (pendientes, vencimientos próximos, estado de tareas) debe entenderse en segundos y con baja fricción.

### Justificación móvil

| Ventaja móvil | Valor frente a la web | Cómo se comprueba |
|---|---|---|
| **Consulta rápida entre clases** | Inicio muestra métricas y próximas tareas sin navegación compleja. | Usuario autenticado llega a Inicio y ve resumen en ≤ 2 toques desde apertura. |
| **Uso con una mano** | Tab bar inferior, botones grandes, formularios cortos, controles táctiles nativos. | Revisión de áreas táctiles ≥ 44pt/48dp y navegación principal alcanzable con pulgar. |
| **Registro/cierre inmediato** | Crear tarea o marcar completada en el momento. | Flujo crear tarea y cambiar estado completado con datos válidos. |
| **Recordatorios y vencimientos visibles** | Pantalla Recordatorios y bloque “Próximas a Vencer” priorizan urgencia. | Filtro por 1/3/7/15 días retorna tareas correctas según API. |
| **Acceso ubicuo** | Misma cuenta/backend; continuidad. | Login móvil muestra las mismas tareas del usuario. |

### Usuario y escenario real

**Usuario principal:** Estudiante universitario/tecnólogo, rol `estudiante`, con tareas académicas de varias materias/categorías, fechas de vencimiento y prioridades.

**Escenario:** Mariana, estudiante de ADSO, sale de clase de Inglés y recuerda que tiene una entrega de “Reading workshop” para el 9 de noviembre. En el bus abre SAID en su celular, inicia sesión, ve en Inicio que tiene 5 pendientes y una tarea próxima a vencer; entra a Tareas, toca “+”, crea la tarea con categoría Inglés, prioridad alta y fecha de vencimiento, y la ve aparecer en la lista. Más tarde, al terminarla, marca el círculo de completado; el sistema cambia su estado, el historial registra el cambio y en Seguimiento puede evidenciar que pasó a Terminada.

### Alcance

| Incluye (V1) | No incluye (V1) |
|---|---|
| Autenticación estudiante: registro, login, cerrar sesión, perfil ver/editar. | Rol administrador y funciones administrativas. |
| Inicio con resumen, pendientes y próximas a vencer. | Notificaciones push del sistema operativo. |
| Tareas: listar, buscar, filtrar, detalle, crear, editar, eliminar, cambiar estado. | Sincronización offline / modo sin conexión completo. |
| Calendario mensual con tareas por fecha y leyenda. | Adjuntos, archivos, imágenes en tareas/notas. |
| Recordatorios: consulta por rango 1/3/7/15 días (API). | Envío automático de correo/SMS/push. |
| Notificaciones: listar/crear/editar/desactivar/eliminar avisos programados vía API. | Centro de preferencias push avanzado. |
| Seguimiento/historial con conteos calculados en dispositivo. | Analítica avanzada/BI. |
| Categorías: crear, listar, editar, eliminar con color. | Compartir categorías entre usuarios. |
| Notas: UI prevista; en V1 puede operar con mock por brecha G-1. | Editor enriquecido, multimedia en notas. |
| Configuración: apariencia local, categorías. | Cambio real de contraseña (G-2, salvo decisión). |
| Estados de carga, vacío, error, éxito y confirmaciones. | Tema claro completo (Could, salvo decisión). |

### Resultado esperado y comprobación

**Resultado esperado:** una especificación completa y trazable (Etapa 1) que permita implementar una app móvil Expo fiel al diseño SAID, consumiendo el backend existente, con brechas explícitas y backlog priorizado.

**Cómo se comprobará:** matriz de trazabilidad sin huecos HU↔pantalla↔API↔tarea; revisión de consistencia Fase 8; checklist de autochequeo; en Etapa 2, pruebas de recorrido en Android, comparación visual con Figma y verificación de criterios de aceptación.

<!-- CONTINUA -->## 02 · Especificación de requisitos (Fase 2)

### 2.1 Historias de usuario

Formato: **“Yo como [rol] requiero [funcionalidad] para [objetivo]”**. Priorización MoSCoW. Cada HU tiene ≥3 criterios de aceptación.

#### HU-01 — Registro de estudiante
| Campo | Detalle |
|---|---|
| **Código** | HU-01 |
| **Historia** | Yo como **estudiante** requiero **registrarme con mis datos personales** para **crear mi cuenta y usar SAID desde el móvil**. |
| **Prioridad** | Must |
| **Dependencias** | Ninguna |
| **API** | `POST /api/auth/registro` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado un nombre, apellido, correo válido y contraseña ≥ 6, cuando envío el registro, entonces la cuenta se crea, recibo token/usuario y navego a Inicio. | Normal |
| CA-02 | Dado un campo faltante, correo inválido o contraseña < 6, cuando intento registrar, entonces veo validación clara junto al campo y no se envía la solicitud inválida. | Datos inválidos |
| CA-03 | Dado un correo ya registrado o error del servidor, cuando envío el registro, entonces veo mensaje de error comprensible y puedo reintentar sin perder los datos escritos. | Error/alternativa |

#### HU-02 — Inicio de sesión
| Campo | Detalle |
|---|---|
| **Código** | HU-02 |
| **Historia** | Yo como **estudiante** requiero **iniciar sesión con mi correo y contraseña** para **acceder de forma segura a mis tareas**. |
| **Prioridad** | Must |
| **Dependencias** | HU-01 |
| **API** | `POST /api/auth/login` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dadas credenciales válidas, cuando inicio sesión, entonces se guarda el token de forma segura y entro a Inicio. | Normal |
| CA-02 | Dado correo/contraseña vacíos o formato inválido, cuando intento entrar, entonces se muestra validación local y no se llama la API. | Datos inválidos |
| CA-03 | Dadas credenciales incorrectas o 401, cuando la API responde error, entonces veo mensaje claro y permanezco en login; si la sesión expira después, la app vuelve a login. | Error/alternativa |

#### HU-03 — Resumen en Inicio
| Campo | Detalle |
|---|---|
| **Código** | HU-03 |
| **Historia** | Yo como **estudiante** requiero **ver un resumen de mis tareas y las próximas a vencer** para **entender rápidamente mi estado académico**. |
| **Prioridad** | Must |
| **Dependencias** | HU-02 |
| **API** | `GET /api/tareas/dashboard/resumen`, `GET /api/tareas?estado=pendiente`, `GET /api/tareas/recordatorios/proximos?dias=3` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado que tengo tareas, cuando abro Inicio, entonces veo tarjetas Pendientes, En Proceso, Vence en 3 días, Tareas terminadas y listas de pendientes/próximas a vencer. | Normal |
| CA-02 | Dado que no tengo tareas, cuando abro Inicio, entonces los contadores muestran 0 y las secciones muestran estado vacío amigable. | Datos faltantes/vacío |
| CA-03 | Dada falla de red/API, cuando carga Inicio, entonces veo estado de error con botón “Reintentar” sin cerrar la app. | Error/alternativa |

#### HU-04 — Consultar, filtrar y buscar tareas
| Campo | Detalle |
|---|---|
| **Código** | HU-04 |
| **Historia** | Yo como **estudiante** requiero **consultar, buscar y filtrar mis tareas** para **encontrar rápido lo que necesito gestionar**. |
| **Prioridad** | Must |
| **Dependencias** | HU-02 |
| **API** | `GET /api/tareas` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado que tengo tareas, cuando abro Tareas, entonces veo la lista con prioridad, categoría, título y control de completado. | Normal |
| CA-02 | Dado que escribo un texto sin coincidencias o un filtro sin resultados, cuando aplico la búsqueda/filtro, entonces veo estado vacío “Sin resultados” y opción de limpiar filtros. | Datos faltantes/alternativa |
| CA-03 | Dada una búsqueda con caracteres especiales o API caída, cuando consulto, entonces la app no se rompe; muestra error con reintentar o resultado vacío según corresponda. | Error |

#### HU-05 — Crear tarea
| Campo | Detalle |
|---|---|
| **Código** | HU-05 |
| **Historia** | Yo como **estudiante** requiero **registrar una tarea con su información principal** para **organizar mis compromisos académicos**. |
| **Prioridad** | Must |
| **Dependencias** | HU-02, HU-11 |
| **API** | `POST /api/tareas`, `GET /api/categorias` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dados título, categoría, fecha de vencimiento y prioridad/estado válidos, cuando guardo, entonces la tarea se crea y aparece en la lista/calendario según corresponda. | Normal |
| CA-02 | Dado que falta título o fecha de vencimiento, cuando intento guardar, entonces veo validación y el formulario no se envía. | Datos inválidos |
| CA-03 | Dada falla de API o sesión expirada, cuando guardo, entonces veo error; si es 401 regreso a login, si es error de red puedo reintentar conservando datos. | Error/alternativa |

#### HU-06 — Editar y eliminar tarea
| Campo | Detalle |
|---|---|
| **Código** | HU-06 |
| **Historia** | Yo como **estudiante** requiero **editar o eliminar una tarea** para **mantener actualizada mi planificación**. |
| **Prioridad** | Must |
| **Dependencias** | HU-04, HU-05 |
| **API** | `GET /api/tareas/{id}`, `PUT /api/tareas/{id}`, `DELETE /api/tareas/{id}` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dada una tarea existente, cuando edito campos válidos y guardo, entonces los cambios se reflejan en detalle y lista. | Normal |
| CA-02 | Dado que intento guardar título vacío o fecha inválida, cuando edito, entonces la app bloquea el guardado con mensaje claro. | Datos inválidos |
| CA-03 | Dado que elijo eliminar, cuando confirmo en el diálogo, entonces la tarea se elimina y desaparece; si cancelo, no hay cambios. | Alternativa/confirmación |

#### HU-07 — Cambiar estado de tarea
| Campo | Detalle |
|---|---|
| **Código** | HU-07 |
| **Historia** | Yo como **estudiante** requiero **cambiar el estado de una tarea** para **marcar mi avance y mantener el seguimiento**. |
| **Prioridad** | Must |
| **Dependencias** | HU-04 |
| **API** | `PATCH /api/tareas/{id}/estado` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dada una tarea pendiente/en proceso, cuando marco completada, entonces el estado cambia a `terminada` y la UI se actualiza. | Normal |
| CA-02 | Dado que la API rechaza el cambio o no hay conexión, cuando intento cambiar estado, entonces veo error y el estado visual se revierte al real. | Error |
| CA-03 | Dado que cambio estado desde lista o detalle, cuando la operación es exitosa, entonces el cambio queda disponible para Seguimiento/Historial. | Alternativa |

#### HU-08 — Ver calendario
| Campo | Detalle |
|---|---|
| **Código** | HU-08 |
| **Historia** | Yo como **estudiante** requiero **visualizar mis tareas en un calendario mensual** para **identificar mis entregas por fecha**. |
| **Prioridad** | Must |
| **Dependencias** | HU-05 |
| **API** | `GET /api/tareas/calendario?anio=&mes=` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado un mes con tareas, cuando abro Calendario, entonces veo marcadores por día y la lista “Tareas de hoy/fecha seleccionada”. | Normal |
| CA-02 | Dado un mes sin tareas, cuando lo consulto, entonces veo el calendario y un estado vacío en la sección de tareas del día. | Vacío |
| CA-03 | Dada falla de API al cambiar de mes, cuando navego, entonces veo error con reintentar y conservo el último mes cargado si existe. | Error/alternativa |

#### HU-09 — Ver recordatorios próximos
| Campo | Detalle |
|---|---|
| **Código** | HU-09 |
| **Historia** | Yo como **estudiante** requiero **ver tareas que vencen en los próximos días** para **anticiparme a entregas cercanas**. |
| **Prioridad** | Must |
| **Dependencias** | HU-05 |
| **API** | `GET /api/tareas/recordatorios/proximos?dias=N` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado que selecciono 1/3/7/15 días, cuando consulto, entonces veo las tareas no terminadas que vencen en ese rango. | Normal |
| CA-02 | Dado que no hay tareas en el rango, cuando consulto, entonces veo estado vacío con texto claro. | Vacío |
| CA-03 | Dado un parámetro inválido o error de red, cuando consulto, entonces la app usa un valor válido por defecto (3) o muestra error recuperable. | Error/alternativa |

#### HU-10 — Seguimiento e historial
| Campo | Detalle |
|---|---|
| **Código** | HU-10 |
| **Historia** | Yo como **estudiante** requiero **ver el historial de cambios de mis tareas** para **hacer seguimiento a mi avance académico**. |
| **Prioridad** | Should |
| **Dependencias** | HU-07 |
| **API** | `GET /api/historial` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado que existen cambios, cuando abro Seguimiento, entonces veo total, cambios a en proceso, cambios a terminada y bitácora reciente. | Normal |
| CA-02 | Dado que no hay historial, cuando abro Seguimiento, entonces veo contadores en 0 y estado vacío de bitácora. | Vacío |
| CA-03 | Dada falla de carga, cuando consulto historial, entonces veo error con reintentar; los conteos se calculan localmente solo con datos recibidos correctamente. | Error |

#### HU-11 — Gestionar categorías
| Campo | Detalle |
|---|---|
| **Código** | HU-11 |
| **Historia** | Yo como **estudiante** requiero **crear y administrar categorías con color** para **clasificar mis tareas y organizar mi información**. |
| **Prioridad** | Must |
| **Dependencias** | HU-02 |
| **API** | `GET/POST/PUT/DELETE /api/categorias` |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado un nombre y color válido, cuando creo categoría, entonces aparece en la lista y en selectores de tarea/nota. | Normal |
| CA-02 | Dado nombre vacío o color inválido, cuando intento crear, entonces se muestra validación y no se envía. | Datos inválidos |
| CA-03 | Dado que intento eliminar una categoría en uso o la API falla, cuando elimino, entonces veo confirmación/advertencia y un error comprensible si no se puede completar. | Alternativa/error |

#### HU-12 — Gestionar notas
| Campo | Detalle |
|---|---|
| **Código** | HU-12 |
| **Historia** | Yo como **estudiante** requiero **crear y consultar notas** para **registrar información académica rápida**. |
| **Prioridad** | Should |
| **Dependencias** | HU-02, HU-11 (S-01) |
| **API** | **BRECHA G-1**. Mock local en V1; propuesta: `GET/POST/PUT/DELETE /api/notas`. API actual solo tiene notas por tarea. |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado título y contenido válidos, cuando creo una nota, entonces aparece en la lista con vista previa, fecha y color/categoría. | Normal |
| CA-02 | Dado título o contenido vacío, cuando intento guardar, entonces veo validación y no se crea la nota. | Datos inválidos |
| CA-03 | Dado que no hay notas o falla el origen de datos, cuando abro Notas, entonces veo estado vacío o error con reintentar; la UI indica si la fuente es mock mientras G-1 esté pendiente. | Vacío/error |

#### HU-13 — Perfil y sesión
| Campo | Detalle |
|---|---|
| **Código** | HU-13 |
| **Historia** | Yo como **estudiante** requiero **consultar/editar mi perfil y cerrar sesión** para **mantener mis datos y proteger mi cuenta en el móvil**. |
| **Prioridad** | Must |
| **Dependencias** | HU-02 |
| **API** | `GET/PUT /api/auth/perfil`; cerrar sesión local; cambio contraseña **G-2**. |

| CA | Criterio | Tipo |
|---|---|---|
| CA-01 | Dado que estoy autenticado, cuando abro Perfil, entonces veo avatar/iniciales, nombre, correo y opciones disponibles. | Normal |
| CA-02 | Dado que edito perfil con correo inválido o campos vacíos, cuando guardo, entonces veo validación y no se envía. | Datos inválidos |
| CA-03 | Dado que cierro sesión o el token expira, cuando ocurre la acción, entonces se elimina el token seguro y la app navega a Login limpiando el estado sensible. | Alternativa/seguridad |

### 2.2 Reglas de negocio (RN) vs. decisiones visuales

| Código | Regla de negocio | Verificación |
|---|---|---|
| RN-01 | El título y la fecha de vencimiento son obligatorios para crear una tarea. | Validación en formulario + rechazo API/Pydantic; prueba con campos vacíos. |
| RN-02 | La contraseña de registro debe tener mínimo 6 caracteres. | Validación local y respuesta API; prueba con 5 y 6 caracteres. |
| RN-03 | Un estudiante solo puede ver y gestionar sus propios datos (tareas, categorías, notificaciones, historial, perfil). | Backend filtra por usuario del JWT; pruebas con dos cuentas. |
| RN-04 | Estados de tarea permitidos: `pendiente`, `en_proceso`, `terminada`. Prioridades: `alta`, `media`, `baja`. | Selectores/chips limitados; API rechaza valores fuera de enum. |
| RN-05 | Cada cambio relevante de tarea genera historial (creación, edición con estado/prioridad, cambio de estado). | Ver en Seguimiento/Historial de tarea tras acciones. |
| RN-06 | No se debe eliminar una categoría en uso sin advertencia clara; si el backend lo impide, se muestra error comprensible. | Diálogo de confirmación; prueba eliminar categoría con tareas asociadas. |
| RN-07 | Una notificación programada requiere tarea, fecha, texto y periodicidad válida (`una_vez`, `diaria`, `semanal`). | Validación de formulario y esquema API. |
| RN-08 | El token JWT expira; ante 401 la sesión se cierra y se solicita autenticación. | Interceptor HTTP; prueba con token inválido/expirado. |
| RN-09 | Los recordatorios próximos consultan rango `dias` entre 1 y 30; UI ofrece 1/3/7/15. | Chips fijos + parámetro validado. |
| RN-10 | Las notas independientes no tienen endpoint backend en V1 (G-1): se usan mocks etiquetados y no se presentan como datos persistidos reales. | Banner/dev note interno y documentación; mock reemplazable en service. |

| Código | Decisión visual (no regla de negocio) | Justificación |
|---|---|---|
| DV-01 | Tema oscuro azul marino con tarjetas azul oscuro y borde brillante. | Fidelidad al Figma. |
| DV-02 | Prioridad con texto + color (ALTA rojo, MEDIA verde, BAJA naranja). | Accesibilidad; no depender solo del color. |
| DV-03 | Tab bar con 4 pestañas; drawer para secciones secundarias. | Frecuencia de uso y ergonomía móvil. |
| DV-04 | Botón “+” en encabezado de pantallas de creación. | Patrón móvil rápido y consistente con Figma. |

### 2.3 Requisitos funcionales

| Código | Requisito | HU | Verificación |
|---|---|---|---|
| RF-01 | El sistema debe permitir registrar e iniciar sesión a estudiantes. | HU-01, HU-02 | Prueba con credenciales válidas/inválidas. |
| RF-02 | El sistema debe mostrar resumen de tareas en Inicio. | HU-03 | Comparar contadores con `/dashboard/resumen`. |
| RF-03 | El sistema debe listar, buscar y filtrar tareas por estado, prioridad, categoría y texto. | HU-04 | Pruebas de filtros combinados. |
| RF-04 | El sistema debe permitir crear, ver detalle, editar y eliminar tareas. | HU-05, HU-06 | Recorrido CRUD completo. |
| RF-05 | El sistema debe permitir cambiar el estado de una tarea. | HU-07 | Marcar completada y verificar historial. |
| RF-06 | El sistema debe mostrar calendario mensual y tareas por fecha. | HU-08 | Navegar meses y seleccionar día. |
| RF-07 | El sistema debe mostrar recordatorios próximos por rango de días. | HU-09 | Probar chips 1/3/7/15. |
| RF-08 | El sistema debe permitir gestionar categorías con color. | HU-11 | CRUD categoría y uso en tarea. |
| RF-09 | El sistema debe mostrar historial/seguimiento de cambios. | HU-10 | Ver bitácora tras cambios de estado. |
| RF-10 | El sistema debe permitir consultar/editar perfil y cerrar sesión. | HU-13 | Editar nombre/correo; cerrar sesión. |
| RF-11 | El sistema debe listar y gestionar notificaciones programadas de la API. | HU-09/Notificaciones | CRUD contra `/api/notificaciones`. |
| RF-12 | El sistema debe presentar notas en UI móvil, con mock etiquetado mientras G-1 esté abierto. | HU-12 | Crear/ver nota en mock; etiqueta visible en doc/código. |

### 2.4 Requisitos no funcionales

| Código | Requisito | Verificación |
|---|---|---|
| RNF-01 | **Usabilidad táctil:** controles interactivos ≥ 44pt iOS / 48dp Android; navegación principal usable con una mano. | Inspección de estilos y prueba en emulador Android. |
| RNF-02 | **Accesibilidad/legibilidad:** contraste suficiente en tema oscuro; prioridad no depende solo del color; etiquetas accesibles en controles. | Revisión visual, TalkBack/lector de pantalla, `accessibilityLabel`. |
| RNF-03 | **Rendimiento:** listas usan renderizado eficiente (`FlatList`); carga inicial de pantalla muestra skeleton/spinner en < 1s de feedback visual. | Prueba con dataset normal y revisión de renders. |
| RNF-04 | **Seguridad/privacidad:** token en `expo-secure-store`; sin secretos en código; URL API por env; datos sensibles no se loguean. | Revisión de código/config; prueba de cierre de sesión y 401. |
| RNF-05 | **Compatibilidad:** soporte Android primero (Expo Go/dev build), adaptable a tamaños comunes de teléfono. | Pruebas en emulador Android y distintos DPIs. |
| RNF-06 | **Manejo de errores/conectividad:** toda pantalla con consumo remoto maneja carga, vacío, error y reintento; 401 redirige a login. | Simular API caída, timeout, 401, listas vacías. |
| RNF-07 | **Mantenibilidad:** arquitectura por capas; tipos TS; componentes reutilizables; sin `fetch` en pantallas. | Revisión de estructura y lint/typecheck. |

### 2.5 Matriz de trazabilidad (HU → pantalla → API → tareas)

| HU | Pantalla(s) | API / Fuente | Tareas backlog (preliminares) |
|---|---|---|---|
| HU-01 | P-01 Registro (derivada) | API-01 | T-03, T-04, T-10 |
| HU-02 | P-00 Login (derivada) | API-02 | T-03, T-04, T-09 |
| HU-03 | P-02 Inicio | API-12, API-05, API-13 | T-08, T-14, T-15 |
| HU-04 | P-03 Tareas | API-05 | T-16, T-17 |
| HU-05 | P-03a Crear/Editar Tarea (derivada) | API-06, API-14 | T-18, T-19 |
| HU-06 | P-03b Detalle Tarea, P-03a Formulario (derivadas) | API-07, API-08, API-10 | T-20, T-21, T-22 |
| HU-07 | P-03 Tareas, P-03b Detalle | API-09 | T-23, T-24 |
| HU-08 | P-05 Calendario | API-11 | T-25, T-26 |
| HU-09 | P-04 Recordatorios | API-13 | T-27 |
| HU-10 | P-08 Seguimiento | API-22 | T-28, T-29 |
| HU-11 | P-10 Configuración/Categorías | API-14..17 | T-30, T-31, T-32 |
| HU-12 | P-06 Notas, P-06a Form Nota (derivada) | G-1 mock / API propuesta | T-33, T-34, T-45, T-46 |
| HU-13 | P-07 Perfil | API-03, API-04, G-2 | T-35, T-36, T-37 |
| Notif. | P-09 Notificaciones | API-18..21 | T-26, T-27, T-38 |
| Transversal | Todas | 401/auth, env | T-01..T-07, T-39..T-44 |

## 03 · Arquitectura (Fase 3)

### 3.1 Tecnologías justificadas

| Tecnología | Uso | Justificación | Alternativa considerada |
|---|---|---|---|
| **React Native + Expo** | Framework móvil | Requisito del taller; acelera desarrollo, build y acceso a APIs nativas. | RN CLI: más configuración nativa, innecesaria para MVP. |
| **TypeScript** | Tipado | Refleja esquemas del backend, reduce errores de contratos. | JS: más rápido al iniciar, menos seguro. |
| **React Navigation** | Navegación | Estándar en RN; soporta stack, tabs y drawer. | Expo Router: viable, pero React Navigation es explícito en requisito. |
| **Axios o fetch** | HTTP | Cliente único con interceptores/token. Axios simplifica interceptores; fetch no agrega dependencia. | Usar ambos: innecesario. **Decisión preliminar:** Axios por interceptores claros; se confirma en Etapa 2. |
| **expo-secure-store** | Token | Almacenamiento seguro para JWT. | AsyncStorage: no adecuado para secretos. |
| **AsyncStorage** | Preferencias no sensibles | Tema, flags UI. | SecureStore para todo: sobrecosto innecesario. |
| **React Context / hooks** | Estado global auth/tema | Suficiente para MVP; evita sobreingeniería. | Redux/Zustand: útil si crece, innecesario ahora. |
| **date-fns/dayjs** (a evaluar) | Fechas ISO ↔ `dd/mm/aaaa` | Formato visual y cálculos de calendario. | Manejo manual: propenso a errores. |

### 3.2 Arquitectura por capas

```mermaid
flowchart TB
  UI[Presentación / Screens] --> C[Componentes reutilizables]
  UI --> H[Hooks de lógica y estado]
  H --> S[Services HTTP / Mock]
  S --> CL[Cliente HTTP único]
  CL --> API[Backend FastAPI /api]
  H --> ST[Contexto/Estado global]
  ST --> SEC[expo-secure-store / AsyncStorage]
  UI --> TH[Theme / Tokens]
  C --> TH
  S --> CFG[config/env]
  CL --> CFG
```

| Capa | Responsabilidad | No debe hacer |
|---|---|---|
| **Presentación (screens)** | Componer UI, capturar eventos, mostrar estados carga/vacío/error/éxito. | No llamar `fetch`/Axios directo; no contener reglas de negocio complejas. |
| **Componentes reutilizables** | Renderizar piezas UI puras/configurables (`TaskCard`, `PriorityBadge`). | No conocer endpoints; no manejar navegación global salvo callbacks. |
| **Navegación** | Definir stacks/tabs/drawer, guards de auth, deep linking futuro. | No cargar datos de negocio. |
| **Hooks** | Orquestar estado, efectos, llamadas a services, transformación para UI. | No renderizar JSX complejo; no conocer detalles HTTP de bajo nivel. |
| **Services** | Encapsular endpoints, mapear request/response, seleccionar mock real. | No manejar estado visual; no acceder a componentes. |
| **Config/utilidades** | `API_URL`, constantes, formateo fechas, validadores, helpers. | No contener lógica de pantalla. |
| **Theme/tipos** | Tokens visuales y contratos TS. | No lógica de negocio. |

**Respuestas explícitas:**
- **¿Por qué un componente visual no debe llamar directo a `fetch`?** Porque acopla UI a transporte, dificulta pruebas, reutilización, manejo centralizado de 401/errores y el reemplazo mock→API real.
- **¿Diferencia servicio vs hook?** El servicio sabe *cómo hablar con la fuente de datos* (endpoint, método, payload). El hook sabe *cuándo y cómo usar ese dato en la pantalla* (loading, error, refresh, estado local, filtros).
- **¿Qué cambia si el servicio pasa de mock a API real?** Solo la implementación del servicio/adaptador y su configuración; el hook y la pantalla conservan el mismo contrato (tipos/funciones), minimizando cambios.

### 3.3 Estructura de carpetas propuesta

```text
src/
  components/
    ui/              # EmptyState, ErrorState, LoadingSkeleton, ConfirmDialog
    layout/          # Header, TabBarIcon, DrawerContent
    tasks/           # TaskCard, PriorityBadge, FilterChips
    forms/           # SearchBar, CategoryPicker, CategoryColorPalette, DateField
    calendar/        # CalendarGrid, DayMarker
  screens/
    auth/            # LoginScreen, RegisterScreen
    home/            # HomeScreen
    tasks/           # TasksScreen, TaskDetailScreen, TaskFormScreen
    calendar/        # CalendarScreen
    reminders/       # RemindersScreen
    notes/           # NotesScreen, NoteFormScreen
    notifications/   # NotificationsScreen
    tracking/        # TrackingScreen
    profile/         # ProfileScreen
    settings/        # SettingsScreen
  navigation/        # RootNavigator, AuthStack, AppDrawer, MainTabs, stacks
  services/
    mocks/           # notes.mock.ts, password.mock.ts (etiquetados)
    http/            # client.ts, interceptors.ts
  hooks/             # useAuth, useTareas, useFiltroTareas, useCalendario...
  utils/             # formatDate, validators, priority, mappers
  config/            # env.ts, constants.ts
  theme/             # colors.ts, spacing.ts, typography.ts, index.ts
  types/             # api.ts, models.ts, navigation.ts
  context/           # AuthContext, ThemeContext
```

| Archivo/carpeta | Responsabilidad |
|---|---|
| `services/http/client.ts` | Crea instancia Axios/fetch wrapper, baseURL, header Authorization, manejo 401. |
| `config/env.ts` | Lee `EXPO_PUBLIC_API_URL`; valores por defecto de desarrollo documentados. |
| `types/models.ts` | Tipos TS: `Usuario`, `Tarea`, `Categoria`, `Notificacion`, `RegistroHistorial`, `ResumenDashboard`. |
| `hooks/useAuth.ts` | Login, registro, perfil, logout, estado autenticado. |
| `hooks/useTareas.ts` | Carga/mutación de tareas y refresco. |
| `hooks/useFiltroTareas.ts` | Estado de filtros/búsqueda conservando colección original. |
| `theme/` | Tokens únicos; evita colores sueltos. |

### 3.4 Inventario de hooks

| Hook | Responsabilidad | Estado que administra | Quién lo usa |
|---|---|---|---|
| `useAuth` | Autenticación, sesión, perfil actual | `user`, `token`, `loading`, `error`, `isAuthenticated` | Login, Register, Perfil, Guard de navegación |
| `useResumen` | Cargar métricas de Inicio | `resumen`, `loading`, `error` | HomeScreen |
| `useTareas` | CRUD/listado de tareas | `tareas`, `loading`, `error`, `refreshing` | TasksScreen, HomeScreen |
| `useFiltroTareas` | Filtros, búsqueda, colección original | `filtroEstado`, `busqueda`, `tareasFiltradas`, `tareasOriginales` | TasksScreen |
| `useTareaDetalle` | Detalle, notas de tarea, historial de tarea | `tarea`, `notas`, `historial`, `loading`, `error` | TaskDetailScreen |
| `useCalendario` | Mes actual, tareas por mes/día | `anio`, `mes`, `tareasMes`, `diaSeleccionado`, `loading` | CalendarScreen |
| `useRecordatorios` | Rango de días y resultados | `dias`, `tareas`, `loading`, `error` | RemindersScreen |
| `useCategorias` | CRUD categorías | `categorias`, `loading`, `error` | SettingsScreen, TaskFormScreen, NoteFormScreen |
| `useHistorial` | Historial y conteos locales | `historial`, `conteos`, `loading`, `error` | TrackingScreen |
| `useNotificaciones` | CRUD notificaciones API | `notificaciones`, `loading`, `error` | NotificationsScreen |
| `useNotas` | Notas independientes (mock/API futura) | `notas`, `loading`, `error`, `source` | NotesScreen |
| `useTema` | Preferencia local de tema | `themeMode`, `setThemeMode` | Settings/Profile, App root |

### 3.5 Inventario de componentes y árbol jerárquico

| Componente | Tipo | Responsabilidad | Padre | Hijos |
|---|---|---|---|---|
| `AppRoot` | Contenedor | Proveedores de contexto y navegación | — | Navigation |
| `Header` | Layout | Hamburguesa, título, acción derecha (+/campana/avatar) | Screens | IconButton |
| `DrawerContent` | Navegación | Opciones drawer y cerrar sesión | DrawerNavigator | DrawerItem |
| `StatCard` | UI | Métrica del dashboard | HomeScreen | Text/Icon |
| `TaskCard` | UI | Prioridad, categoría, título, acción completar | Lists | PriorityBadge |
| `PriorityBadge` | UI | Texto+color de prioridad | TaskCard/Detail | — |
| `FilterChips` | UI | Chips de filtro estado/rango | Tasks/Reminders | Chip |
| `SearchBar` | Input | Búsqueda por texto | Tasks/Notes | TextInput |
| `CategoryPicker` | Input táctil | Selección de categoría en bottom sheet | TaskForm/NoteForm | BottomSheet/List |
| `CategoryColorPalette` | Input táctil | Selección color categoría | SettingsScreen | ColorSwatch |
| `CalendarGrid` | UI | Cuadrícula mensual y marcadores | CalendarScreen | DayCell |
| `NoteCard` | UI | Título, preview, fecha, color | NotesScreen | — |
| `EmptyState` | Estado | Mensaje/ilustración sin datos | Varias | — |
| `ErrorState` | Estado | Error y botón reintentar | Varias | — |
| `LoadingSkeleton` | Estado | Placeholder de carga | Varias | — |
| `ConfirmDialog` | Feedback | Confirmar eliminar/cerrar sesión | Varias | Modal |

**Árbol jerárquico (resumen):**

```mermaid
flowchart TD
  App --> AuthProvider
  AuthProvider --> ThemeProvider
  ThemeProvider --> RootNavigator
  RootNavigator --> AuthStack
  RootNavigator --> AppDrawer
  AppDrawer --> MainTabs
  AppDrawer --> TasksStack
  AppDrawer --> RemindersScreen
  AppDrawer --> NotificationsScreen
  AppDrawer --> TrackingScreen
  AppDrawer --> SettingsScreen
  MainTabs --> HomeScreen
  MainTabs --> CalendarScreen
  MainTabs --> NotesScreen
  MainTabs --> ProfileScreen
  HomeScreen --> Header
  HomeScreen --> StatCard
  HomeScreen --> TaskCard
  TasksScreen --> Header
  TasksScreen --> SearchBar
  TasksScreen --> FilterChips
  TasksScreen --> TaskCard
  TaskCard --> PriorityBadge
```

**Justificación de cantidad:** se priorizan componentes con reutilización real (cards, estados, badges, filtros, inputs táctiles). No se atomiza en exceso para evitar sobreingeniería del MVP; se extrae componente cuando se repite ≥2 veces o encapsula comportamiento/estilo complejo.

### 3.6 Comunicación padre-hijo / hijo-padre

| Escenario | Flujo | Decisión |
|---|---|---|
| **Pintar lista de tareas** | `TasksScreen` usa `useTareas` + `useFiltroTareas`; pasa `tareasFiltradas` a `FlatList`; cada item renderiza `TaskCard` vía props. | Padre posee datos; hijo solo presenta. |
| **Seleccionar tarea y abrir detalle** | `TaskCard` recibe `onPress(id_tarea)`; padre navega a `TaskDetail` con `id_tarea`. Detalle carga por `GET /api/tareas/{id}`. | Se pasa **solo `id`** por navegación; evita datos obsoletos. La selección activa no se conserva globalmente salvo parámetro de ruta. |
| **Cambiar filtro y actualizar lista** | `FilterChips` emite `onChange(filtro)`; hook actualiza estado de filtro; se calcula lista derivada desde `tareasOriginales`. | Se conserva colección original; no se muta ni se pierde al limpiar filtro. |
| **Marcar completada** | `TaskCard` emite `onToggleStatus`; hook llama `PATCH /estado`, hace actualización optimista o refresca; ante error revierte. | Hijo no llama API; padre/hook gestiona efecto. |

### 3.7 Seguridad

| Aspecto | Decisión | Justificación |
|---|---|---|
| **Autenticación** | JWT Bearer obtenido en login/registro. | Compatible con backend actual. |
| **Almacenamiento token** | `expo-secure-store`. | Evita exposición en almacenamiento plano. |
| **401** | Interceptor limpia sesión y redirige a Login. | Cumple RN-08. |
| **Datos personales** | Nombre, apellido, correo, tareas, notas, historial. | Mínimo necesario; no se almacenan contraseñas. |
| **Validación** | Cliente valida UX; backend valida autoridad final. | Nunca confiar solo en cliente. |
| **Secretos** | Ninguna credencial DB en app; `EXPO_PUBLIC_API_URL` en env. | Móvil es cliente público. |
| **Transporte** | HTTPS en producción; HTTP solo desarrollo local. | Proteger token y datos. |

### 3.8 Decisiones arquitectónicas

| # | Decisión | Alternativa considerada | Justificación |
|---|---|---|---|
| DA-01 | Arquitectura por capas `screens/components/hooks/services/config/theme/types`. | Lógica en pantallas. | Mantenibilidad, pruebas, trazabilidad del taller. |
| DA-02 | Cliente HTTP único con interceptor de token y 401. | Llamadas `fetch` dispersas. | Centraliza seguridad y errores. |
| DA-03 | Token en `expo-secure-store`. | AsyncStorage. | Seguridad adecuada para credenciales de sesión. |
| DA-04 | Navegación híbrida: Tabs + Drawer + Stacks. | Solo tabs o solo drawer. | Tabs para frecuente; drawer para secundario; stack para detalle/formularios. |
| DA-05 | Pasar `id_tarea` por ruta y cargar detalle. | Pasar objeto completo. | Evita stale data y simplifica refresco. |
| DA-06 | Notas independientes como mock detrás de `noteService` (G-1). | Esperar backend o mezclar notas de tarea. | Permite UI y reemplazo limpio futuro. |
| DA-07 | Conteos de Seguimiento calculados en dispositivo desde historial. | Endpoint agregado backend. | No existe endpoint; se documenta cálculo local. |

### 3.9 Diagramas obligatorios (Mermaid)

#### Arquitectura general
```mermaid
flowchart LR
  subgraph Mobile[App React Native + Expo]
    UI[Screens/Components]
    HK[Hooks]
    SV[Services]
    CTX[Auth/Theme Context]
    TH[Theme/Tokens]
  end
  subgraph Device[Dispositivo]
    SS[SecureStore JWT]
    AS[AsyncStorage prefs]
  end
  subgraph Backend[FastAPI + PostgreSQL]
    API[/REST /api/]
  end
  UI --> HK
  HK --> SV
  HK --> CTX
  SV --> API
  CTX --> SS
  CTX --> AS
  UI --> TH
```

#### Árbol de componentes
```mermaid
flowchart TD
  A[App] --> B[RootNavigator]
  B --> C[AuthStack]
  B --> D[AppDrawer]
  D --> E[MainTabs]
  D --> F[SecondaryStacks]
  E --> H[Home]
  E --> CAL[Calendar]
  E --> N[Notes]
  E --> P[Profile]
  F --> T[Tasks]
  F --> R[Reminders]
  F --> NO[Notifications]
  F --> TR[Tracking]
  F --> S[Settings]
  T --> TC[TaskCard]
  TC --> PB[PriorityBadge]
```

#### Flujo de consulta
```mermaid
flowchart TD
  U[Usuario abre Tareas] --> S[TasksScreen]
  S --> H[useTareas]
  H --> SV[taskService.listar]
  SV --> API[GET /api/tareas]
  API -->|200| OK[Datos]
  API -->|401| AUTH[Logout -> Login]
  API -->|Error| ERR[ErrorState]
  OK --> R[Render TaskCard]
  ERR --> RT[Reintentar]
```

#### Flujo de filtrado
```mermaid
flowchart TD
  O[Lista original cargada] --> F[Usuario cambia chip/búsqueda]
  F --> HK[useFiltroTareas]
  HK --> C{Aplica filtro sobre original}
  C -->|Con resultados| L[Render lista filtrada]
  C -->|Sin resultados| E[EmptyState Sin resultados]
  E --> CL[Limpiar filtros]
  CL --> O
```

#### Diagrama de secuencia — seleccionar tarea y ver detalle
```mermaid
sequenceDiagram
  participant U as Usuario
  participant TS as TasksScreen
  participant TC as TaskCard
  participant N as Navigation
  participant DS as TaskDetailScreen
  participant H as useTareaDetalle
  participant S as taskService
  participant API as FastAPI

  U->>TC: Toca tarea
  TC->>TS: onPress(id_tarea)
  TS->>N: navigate(TaskDetail, {id_tarea})
  N->>DS: monta pantalla
  DS->>H: cargarDetalle(id_tarea)
  H->>S: getById(id_tarea)
  S->>API: GET /api/tareas/{id}
  API-->>S: 200 TareaRespuesta
  S-->>H: tarea
  H-->>DS: estado listo
  DS-->>U: muestra detalle
```

#### Diagrama de estados — carga de datos
```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Loading: montar/refrescar
  Loading --> Success: datos recibidos
  Loading --> Empty: respuesta vacía
  Loading --> Error: fallo red/API
  Success --> Loading: pull-to-refresh
  Empty --> Loading: reintentar/cambiar filtro
  Error --> Loading: reintentar
  Error --> SessionExpired: 401
  SessionExpired --> [*]
```

#### Flujo de navegación
```mermaid
flowchart TD
  Login --> Home
  Register --> Home
  Home --> Tasks
  Home --> Calendar
  Home --> Notes
  Home --> Profile
  Drawer --> Home
  Drawer --> Calendar
  Drawer --> Tasks
  Drawer --> Notes
  Drawer --> Reminders
  Drawer --> Notifications
  Drawer --> Tracking
  Drawer --> Profile
  Drawer --> Settings
  Drawer --> Logout
  Tasks --> TaskDetail
  Tasks --> TaskFormCreate
  TaskDetail --> TaskFormEdit
  TaskDetail --> ConfirmDelete
```

**Pregunta de control:** Un desarrollador que no participó podría construir la V1 con estos diagramas **parcialmente**; para construcción completa necesita además inventario de pantallas (04), fichas CMP (05), matriz API (07), tokens/estados (05), backlog y criterios (08) y contrato de datos. Con 01–09 juntos, sí es viable.
## 04 · Navegación (Fase 4)

### 4.1 Inventario de pantallas

| Código | Pantalla | Tipo | Propósito | Pantalla anterior | Pantalla siguiente / salida | HU / Origen |
|---|---|---|---|---|---|---|
| P-00 | **Splash / Bootstrap** | Derivada | Verificar token en SecureStore, decidir ruta inicial, mostrar carga breve. | Apertura app | P-01 Login o P-02 Inicio | RNF-04, HU-02 |
| P-01 | **Inicio de sesión** | Derivada | Autenticar estudiante con correo/contraseña. | P-00 / sesión expirada | P-02 Inicio; P-01b Registro | HU-02 |
| P-01b | **Registro** | Derivada | Crear cuenta de estudiante. | P-01 | P-02 Inicio (auto-login) o P-01 | HU-01 |
| P-02 | **Inicio** | Figma | Mostrar resumen, pendientes y próximas a vencer. | P-01/P-00 / tabs/drawer | P-03, P-03b, P-04, P-09, P-05, P-06, P-07 | HU-03 |
| P-03 | **Tareas** | Figma | Listar, buscar, filtrar y completar tareas. | Drawer, P-02 | P-03a Detalle, P-03b Crear | HU-04, HU-07 |
| P-03a | **Detalle de tarea** | Derivada | Ver información completa, notas de tarea, historial y acciones. | P-03, P-02, P-05, P-04 | P-03b Editar; volver; confirmación eliminar | HU-06, HU-07, API-24 |
| P-03b | **Formulario tarea (Crear/Editar)** | Derivada | Capturar/editar datos de tarea. | P-03 (+), P-03a (editar) | Volver a P-03/P-03a con éxito; cancelar | HU-05, HU-06 |
| P-04 | **Recordatorios** | Figma | Consultar tareas próximas a vencer por rango 1/3/7/15 días. | Drawer, P-02 | P-03a Detalle (opcional); P-04a crear aviso | HU-09 |
| P-04a | **Formulario notificación/aviso** | Derivada | Programar aviso asociado a tarea. | P-04 (+) / P-09 (+) | Volver con éxito/cancelar | API-19, HU-09 |
| P-05 | **Calendario** | Figma | Ver tareas por mes/día con marcadores y leyenda. | Tab/drawer | P-03a Detalle; cambio de mes | HU-08 |
| P-06 | **Notas** | Figma | Listar/buscar notas independientes. | Tab/drawer | P-06a Crear/Editar | HU-12, G-1 |
| P-06a | **Formulario nota (Crear/Editar)** | Derivada | Capturar título, contenido, categoría/color. | P-06 (+) / tarjeta nota | Volver a P-06 | HU-12, G-1 |
| P-07 | **Perfil** | Figma | Ver datos del usuario y accesos de cuenta. | Tab/drawer | P-07a Editar; P-09; P-10; logout | HU-13 |
| P-07a | **Editar perfil** | Derivada | Actualizar nombre, apellido, correo. | P-07 | Volver a P-07 | HU-13, API-04 |
| P-08 | **Seguimiento** | Figma | Ver conteos e historial reciente. | Drawer | P-03a Detalle (opcional) | HU-10 |
| P-09 | **Notificaciones** | Figma | Listar avisos programados; estado vacío. | Drawer, P-07, P-02 campana | P-04a Crear/Editar | API-18..21 |
| P-10 | **Configuración** | Figma | Apariencia y gestión de categorías. | Drawer, P-07 | Volver; confirmar eliminación categoría | HU-11, G-3 |

**Modales/diálogos transversales:** D-01 Confirmar eliminar tarea, D-02 Confirmar eliminar categoría, D-03 Confirmar eliminar nota, D-04 Confirmar eliminar notificación, D-05 Confirmar cerrar sesión, D-06 Selector fecha/hora nativo, D-07 Bottom sheet categoría, D-08 Toast/feedback éxito.

### 4.2 Diagrama de navegación

```mermaid
flowchart TD
  APP[Apertura app] --> BOOT{Token válido en SecureStore?}
  BOOT -->|No| LOGIN[P-01 Login]
  BOOT -->|Sí/validando| HOME[P-02 Inicio]
  BOOT -->|Error lectura| LOGIN

  LOGIN -->|Credenciales válidas| HOME
  LOGIN -->|Ir a registro| REG[P-01b Registro]
  LOGIN -->|Datos inválidos| LOGIN_ERR[Error validación inline]
  LOGIN -->|401/red/API| LOGIN_NET[Mensaje error + reintentar]

  REG -->|Registro OK| HOME
  REG -->|Volver| LOGIN
  REG -->|Datos inválidos| REG_ERR[Validación inline]
  REG -->|Error API| REG_NET[Mensaje + conservar datos]

  HOME --> TAB[Tab bar]
  TAB --> HOME
  TAB --> CAL[P-05 Calendario]
  TAB --> NOTES[P-06 Notas]
  TAB --> PROF[P-07 Perfil]

  HOME --> DRAW[Drawer]
  DRAW --> HOME
  DRAW --> CAL
  DRAW --> TASKS[P-03 Tareas]
  DRAW --> NOTES
  DRAW --> REM[P-04 Recordatorios]
  DRAW --> NOTIF[P-09 Notificaciones]
  DRAW --> TRACK[P-08 Seguimiento]
  DRAW --> PROF
  DRAW --> SET[P-10 Configuración]
  DRAW -->|Cerrar sesión + confirmar| LOGOUT[Cerrar sesión]
  LOGOUT --> LOGIN

  TASKS -->|Tocar tarjeta| TDET[P-03a Detalle tarea]
  TASKS -->|+| TFORM[P-03b Formulario tarea]
  TDET -->|Editar| TFORM
  TDET -->|Eliminar + confirmar| TASKS
  TDET -->|Volver| BACK[Pop stack]
  TFORM -->|Guardar OK| BACK
  TFORM -->|Cancelar| BACK
  TFORM -->|Validación| TFORM_ERR[Inline error]
  TFORM -->|API error| TFORM_NET[Error + reintentar]

  CAL -->|Tocar tarea del día| TDET
  REM -->|Tocar tarea| TDET
  REM -->|+| NFORM[P-04a Formulario notificación]
  NOTIF -->|+ / editar| NFORM
  NFORM -->|Guardar OK| BACK
  NFORM -->|Cancelar| BACK

  NOTES -->|+ / editar| NOTEFORM[P-06a Formulario nota]
  NOTEFORM -->|Guardar OK/mock| NOTES

  PROF -->|Editar perfil| PEDIT[P-07a Editar perfil]
  PEDIT -->|Guardar OK| PROF
  PROF -->|Notificaciones| NOTIF
  PROF -->|Tema/Config| SET

  SET -->|Crear/editar/eliminar categoría| SET
  SET -->|Eliminar en uso| CAT_WARN[Confirmación/advertencia]

  ANY[Cualquier pantalla protegida] -->|401| LOGOUT
  ANY -->|Sin conexión/API caída| ERR[Estado error + Reintentar]
```

### 4.3 Flujo principal

**Flujo principal — crear y completar una tarea desde móvil**

1. **Apertura:** el usuario abre SAID; P-00 verifica token en SecureStore.
2. **Autenticación:** si no hay sesión, va a P-01; ingresa credenciales válidas; `POST /api/auth/login`; token se guarda seguro; navega a P-02.
3. **Inicio:** P-02 carga `GET /api/tareas/dashboard/resumen`, pendientes y próximas 3 días; muestra métricas y listas.
4. **Ir a Tareas:** usuario abre drawer o atajo y entra a P-03; se carga `GET /api/tareas`.
5. **Crear:** toca “+”; abre P-03b en modo crear; selecciona categoría (bottom sheet, API-14), ingresa título, descripción, fecha vencimiento (selector nativo), prioridad (chips).
6. **Guardar:** valida localmente; envía `POST /api/tareas`; recibe 201; muestra feedback de éxito y vuelve a P-03.
7. **Verificación:** P-03 refresca lista; la tarea aparece con badge de prioridad, categoría y título.
8. **Completar:** usuario toca el círculo de completar; UI envía `PATCH /api/tareas/{id}/estado` con `terminada`; actualiza tarjeta.
9. **Seguimiento:** usuario entra a P-08 desde drawer; `GET /api/historial`; ve conteos calculados localmente y la bitácora con el cambio reciente.
10. **Salida/continuidad:** puede volver a Inicio o cerrar sesión desde drawer con confirmación.

### 4.4 Flujos alternativos

| Código | Escenario | Disparador | Comportamiento esperado | Recuperación |
|---|---|---|---|---|
| FA-01 | **Sin resultados** | Búsqueda/filtro sin coincidencias; mes sin tareas; historial vacío; notificaciones vacías. | Mostrar `EmptyState` con mensaje contextual y acción útil (“Limpiar filtros”, “Crear tarea/nota”). | Usuario limpia filtros o crea contenido. |
| FA-02 | **API sin respuesta / sin conexión** | Timeout, red caída, 5xx. | Mostrar `ErrorState` con mensaje comprensible, sin borrar datos ya visibles si existen; botón “Reintentar”. | Reintentar; conservar formulario. |
| FA-03 | **Sesión expirada / 401** | Token inválido/expirado en cualquier request protegido. | Interceptor limpia SecureStore/contexto; redirige a P-01 con mensaje “Tu sesión expiró”. | Usuario inicia sesión nuevamente. |
| FA-04 | **Usuario cancela acción destructiva** | Eliminar tarea/categoría/nota/notificación o cerrar sesión. | Mostrar `ConfirmDialog`; al cancelar, no se ejecuta mutación. | Regresa al estado anterior. |
| FA-05 | **Datos incompletos/inválidos** | Guardar formulario sin título/fecha/correo inválido/contraseña corta. | Validación inline, foco/mensaje claro, no llamar API. | Usuario corrige y reenvía. |

### 4.5 Justificación de navegación móvil

| Patrón | Uso en SAID | Justificación |
|---|---|---|
| **Bottom tab bar (4)** | Inicio, Calendario, Notas, Perfil | Acceso rápido con pulgar a lo más frecuente; visible en todo momento. |
| **Drawer** | Tareas, Recordatorios, Notificaciones, Seguimiento, Configuración, Cerrar sesión | Secciones secundarias o de gestión sin saturar la tab bar. |
| **Stack** | Detalle, formularios, editar perfil | Flujo natural de profundidad: listar → detalle → editar; back nativo. |
| **Modales/Bottom sheets** | Confirmaciones, selector categoría, fecha nativa | Evitan perder contexto; adecuados para decisiones puntuales. |
| **Guard de autenticación** | P-00 y rutas protegidas | Garantiza seguridad y experiencia coherente ante 401. |
## 05 · Mockups y prototipo (Fase 5)

### 5.1 Especificación de diseño (tokens, base 5.1 — aproximados)

> Valores aproximados por no poder extraer el Figma exacto. Deben reemplazarse por tokens Figma al exportarlos.

| Token | Valor propuesto | Uso | Estado |
|---|---|---|---|
| `color.bg.primary` | `#02023F` / degradado hacia `#000046` | Fondo principal | Aproximado |
| `color.bg.card` | `#0B0B4A` | Tarjetas | Aproximado |
| `color.border.accent` | `#1A4BFF` | Borde fino brillante | Aproximado |
| `color.action.primary` | `#1A4BFF` | Botón primario, FAB, activo | Aproximado |
| `color.text.primary` | `#FFFFFF` | Texto principal | Confirmado por diseño |
| `color.text.secondary` | `#B8C0D9` | Subtexto/fechas | Aproximado |
| `color.priority.high` | `#FF3B30` | ALTA | Aproximado |
| `color.priority.medium` | `#34C759` | MEDIA | Aproximado (S-05) |
| `color.priority.low` | `#FF9F0A` | BAJA | Aproximado (S-05) |
| `color.success` | `#34C759` | Éxito/completada | Aproximado |
| `color.danger` | `#FF3B30` | Eliminar/error crítico | Aproximado |
| `font.family` | `Lexend`/`Poppins` (pendiente) | Sans geométrica redonda | Pendiente Figma |
| `font.title` | 24–28, bold, tracking amplio | Títulos de pantalla | Aproximado |
| `font.body` | 14–16, regular/medium | Texto general | Aproximado |
| `radius.card` | 14–16 | Tarjetas | Aproximado |
| `radius.button` | 12 / pill según caso | Botones/chips | Aproximado |
| `space.xs/sm/md/lg` | 4/8/16/24 | Espaciado | Aproximado |
| `touch.min` | 44pt iOS / 48dp Android | Áreas táctiles | RNF-01 |
| `safeArea` | Respetar insets superior/inferior | Todas las pantallas | Obligatorio |

### 5.2 Descripción detallada de pantallas

#### Pantallas Figma

| Pantalla | Estructura UI (fiel a 5.3) | Estados |
|---|---|---|
| **P-02 Inicio** | Header: logo SAID + subtítulo, campana, avatar. 4 `StatCard`: Pendientes, En Proceso, Vence en 3 días (alerta), Tareas terminadas (destacada degradado/trofeo). Sección “Tareas Pendientes”: tarjetas con punto prioridad + categoría + título. Sección “Próximas a Vencer”: similar. | **Carga:** skeleton cards/listas. **Vacío:** contadores 0, mensajes vacíos. **Error:** ErrorState con Reintentar. **Éxito:** datos actuales; pull-to-refresh. |
| **P-03 Tareas** | Header “Tareas” + “+”. SearchBar “Buscar Tarea”. `FilterChips`: Todas, Pendientes, En progreso, Completadas. Lista `TaskCard`: badge prioridad, categoría negrita, título, círculo completar derecha. | **Carga:** skeleton. **Vacío:** “Aún no tienes tareas” + CTA. **Sin resultados:** “No hay coincidencias” + limpiar filtros. **Error:** reintentar. **Éxito:** lista actualizada. |
| **P-04 Recordatorios** | Header “Recordatorios” + “+”. Texto “Mostrar tareas que vencen en los próximos:”. Chips `1 Día, 3 Días, 7 Días, 15 Días`. Tarjetas: ícono campana, categoría, título, fecha vencimiento `dd/mm/aaaa`. | **Carga:** skeleton. **Vacío:** sin tareas en rango. **Error:** reintentar. **Éxito:** lista por rango. |
| **P-05 Calendario** | Header “Calendario”. Selector mes con `< >`. Grid `L M M J V S D`. Días con marcadores color; día actual resaltado. Sección “Tareas de hoy – fecha seleccionada” con puntos color + título. Leyenda `ALTA / MEDIA / BAJA`. | **Carga:** skeleton. **Vacío día:** sin tareas para fecha. **Error:** reintentar; conservar último mes. **Éxito:** marcadores y lista por día. |
| **P-06 Notas** | Header “Notas” + “+”. SearchBar “Buscar Nota”. `NoteCard`: ícono lápiz, título, preview truncada, fecha abajo derecha, punto color arriba derecha. | **Carga:** skeleton. **Vacío:** sin notas. **Sin resultados:** limpiar búsqueda. **Error:** reintentar. **Éxito:** lista; fuente mock etiquetada por G-1. |
| **P-07 Perfil** | Avatar circular grande, nombre, correo, botón “Editar Perfil”. Lista con chevron: Información Personal, Cambiar Contraseña, Notificaciones, Tema. | **Carga:** skeleton. **Error:** reintentar. **Éxito:** datos API-03. **Cambiar contraseña:** “Próximamente” (S-02). **Tema/Notificaciones:** según S-03/S-04. |
| **P-08 Seguimiento** | Tarjetas: “Registro de historial” (total), “Cambios a *en proceso*”, “Cambios a *Terminada*” (trofeo). “Bitácora de cambios (más reciente)”: categoría, título, badge prioridad, fecha. | **Carga:** skeleton. **Vacío:** contadores 0, bitácora vacía. **Error:** reintentar. **Éxito:** conteos calculados localmente desde historial. |
| **P-09 Notificaciones** | Header “Notificaciones”. Estado vacío Figma: ilustración buzón, “No tienes notificaciones”, “Se crean automáticamente al programar avisos sobre tus tareas.” Lista cuando existan: tarea, texto, fecha, periodicidad, activa. | **Carga:** skeleton. **Vacío:** ilustración/texto Figma. **Error:** reintentar. **Éxito:** lista con acciones editar/desactivar/eliminar. |
| **P-10 Configuración** | Tarjeta Apariencia: switch “Modo oscuro”. Tarjeta Categorías: input nombre, paleta 7 colores, botón `+Crear`; lista categorías con punto color y papelera. | **Carga:** skeleton categorías. **Vacío categorías:** “Crea tu primera categoría”. **Error:** reintentar. **Éxito:** CRUD categorías; confirmación al eliminar. |

#### Pantallas derivadas (mismo estilo visual, marcadas como no Figma)

| Pantalla | Estructura UI | Estados |
|---|---|---|
| **P-00 Splash/Bootstrap** | Fondo SAID, logo centrado, indicador carga discreto. | Carga verificando sesión; error fallback a Login. |
| **P-01 Login** | Logo SAID, campos correo/contraseña, botón “Iniciar sesión”, enlace “Crear cuenta”. | Inicial, validación, carga, error, éxito. |
| **P-01b Registro** | Nombre, apellido, correo, contraseña; botón “Registrarme”; enlace login. | Validación campos/correo/contraseña ≥6, carga, error, éxito. |
| **P-03a Detalle tarea** | Header volver + editar/eliminar. Título, categoría, prioridad badge, estado, fecha vencimiento, descripción, notas de tarea (API-24), historial de tarea (API-23), cambiar estado. | Carga, error, vacíos locales notas/historial, éxito, confirmación eliminar. |
| **P-03b Formulario tarea** | Título*, categoría* (bottom sheet), descripción, fecha vencimiento* (picker nativo), prioridad (chips), estado. Guardar/Cancelar. | Inicial crear/editar, validación, carga, error conservando datos, éxito. |
| **P-04a Formulario notificación** | Tarea, fecha/hora, texto, periodicidad, activa. | Validación, carga, error, éxito. |
| **P-06a Formulario nota** | Título*, contenido*, categoría/color (S-01), guardar/cancelar. Mock G-1. | Validación, carga, error, éxito. |
| **P-07a Editar perfil** | Nombre, apellido, correo; guardar/cancelar. | Validación, carga, error, éxito. |

### 5.3 Fichas de componente (CMP-xx)

#### CMP-01 — Selector de categoría (Bottom Sheet)
| Campo | Detalle |
|---|---|
| **Necesidad** | Seleccionar categoría al crear/editar tarea o nota. |
| **Tipo** | Bottom sheet con lista seleccionable. |
| **Datos** | `Categoria[]` desde API-14/mock; `id_tipo_tarea`, `descripcion`, `color_categoria`. |
| **Acción** | Toca campo → abre sheet → selecciona → confirma. |
| **Respuesta** | Cierra sheet y actualiza campo con nombre/color. |
| **Estados** | Cerrado, abierto, cargando, vacío, error, seleccionado. |
| **Validaciones** | Categoría obligatoria en tarea. |
| **Accesibilidad** | `accessibilityRole="button"`, label “Seleccionar categoría”, foco al abrir, cierre por gesto/botón. |
| **Origen de datos** | `GET /api/categorias`. |
| **Decisión frente a web** | En móvil, bottom sheet evita dropdown pequeño y mejora área táctil. |

#### CMP-02 — Selector de fecha/hora (Nativo)
| Campo | Detalle |
|---|---|
| **Necesidad** | Definir fecha de vencimiento de tarea / fecha de notificación. |
| **Tipo** | DateTimePicker nativo. |
| **Datos** | Fecha ISO 8601; display `dd/mm/aaaa` (y hora si aplica). |
| **Acción** | Toca campo → abre picker nativo → selecciona → confirma/cancela. |
| **Respuesta** | Actualiza valor ISO interno y texto visible. |
| **Estados** | Vacío, con valor, abierto, error validación. |
| **Validaciones** | Obligatoria en tarea; formato válido. |
| **Accesibilidad** | Label claro, valor leído por lector. |
| **Origen de datos** | Entrada usuario; persistencia vía API tarea/notificación. |
| **Decisión frente a web** | Picker nativo por ergonomía, locale y teclado. |

#### CMP-03 — Selector de prioridad (Chips/Segmentado)
| Campo | Detalle |
|---|---|
| **Necesidad** | Elegir prioridad alta/media/baja. |
| **Tipo** | Chips segmentados de opción única. |
| **Datos** | Enum `alta | media | baja`. |
| **Acción** | Tocar chip. |
| **Respuesta** | Marca chip activo; valor se usa al guardar. |
| **Estados** | Sin selección, seleccionado, deshabilitado. |
| **Validaciones** | Valor dentro de enum; default `media`. |
| **Accesibilidad** | `accessibilityRole="radio"`/group, texto + color, contraste. |
| **Origen de datos** | Constante local alineada a API. |
| **Decisión frente a web** | Chips por pocas opciones y toque rápido. |

#### CMP-04 — Chips de filtro
| Campo | Detalle |
|---|---|
| **Necesidad** | Filtrar tareas por estado o recordatorios por rango. |
| **Tipo** | Grupo de chips horizontales. |
| **Datos** | Tareas: Todas/Pendientes/En progreso/Completadas. Recordatorios: 1/3/7/15 días. |
| **Acción** | Tocar chip. |
| **Respuesta** | Actualiza filtro y recarga/filtra lista. |
| **Estados** | Activo, inactivo, deshabilitado durante carga opcional. |
| **Validaciones** | Solo valores permitidos. |
| **Accesibilidad** | Rol botón/radio, estado seleccionado anunciado. |
| **Origen de datos** | Constantes UI; consulta API. |
| **Decisión frente a web** | Mejor para pulgar y visibilidad. |

#### CMP-05 — Interruptor de tema
| Campo | Detalle |
|---|---|
| **Necesidad** | Cambiar preferencia de apariencia. |
| **Tipo** | `Switch` nativo. |
| **Datos** | `dark | light` (light Could). |
| **Acción** | Tocar switch. |
| **Respuesta** | Persiste preferencia local y actualiza tema. |
| **Estados** | On/off, deshabilitado si tema claro no implementado. |
| **Validaciones** | N/A. |
| **Accesibilidad** | Label “Modo oscuro”, estado anunciado. |
| **Origen de datos** | Preferencia local (AsyncStorage). |
| **Decisión frente a web** | Switch nativo comunica estado binario. |

#### CMP-06 — Paleta de color de categoría
| Campo | Detalle |
|---|---|
| **Necesidad** | Elegir color de categoría al crear/editar. |
| **Tipo** | Selector visual de 7 swatches. |
| **Datos** | Lista de colores hex permitidos. |
| **Acción** | Tocar swatch. |
| **Respuesta** | Marca color seleccionado; se envía `color_categoria`. |
| **Estados** | Seleccionado, no seleccionado, foco. |
| **Validaciones** | Color en formato `#RRGGBB`. |
| **Accesibilidad** | Label por color, borde de selección no solo color. |
| **Origen de datos** | Constante UI + API categorías. |
| **Decisión frente a web** | Paleta limitada evita errores y es más rápida. |

#### CMP-07 — Círculo de completar tarea
| Campo | Detalle |
|---|---|
| **Necesidad** | Marcar tarea como terminada rápidamente. |
| **Tipo** | Botón circular táctil en `TaskCard`. |
| **Datos** | `id_tarea`, `estado`. |
| **Acción** | Tocar círculo. |
| **Respuesta** | Llama `PATCH /estado`; actualiza UI. |
| **Estados** | Pendiente, en proceso, completado, cargando, error/reversión. |
| **Validaciones** | Estado permitido por API. |
| **Accesibilidad** | Label “Marcar tarea como completada”; área ≥ 44/48. |
| **Origen de datos** | API-09. |
| **Decisión frente a web** | Control táctil grande en lugar de checkbox pequeño. |

#### CMP-08 — SearchBar
| Campo | Detalle |
|---|---|
| **Necesidad** | Buscar tareas/notas por texto. |
| **Tipo** | Input con ícono lupa y limpiar. |
| **Datos** | Texto libre; parámetro `buscar`. |
| **Acción** | Escribir; debounce opcional; limpiar. |
| **Respuesta** | Filtra/consulta resultados. |
| **Estados** | Vacío, con texto, enfocado, sin resultados. |
| **Validaciones** | Trim; evitar consultas excesivas. |
| **Accesibilidad** | `accessibilityLabel`, botón limpiar accesible. |
| **Origen de datos** | API-05 / mock notas. |
| **Decisión frente a web** | Altura táctil y teclado adecuado. |

#### CMP-09 — ConfirmDialog
| Campo | Detalle |
|---|---|
| **Necesidad** | Confirmar acciones destructivas o cierre de sesión. |
| **Tipo** | Modal de confirmación. |
| **Datos** | Título, mensaje, acción confirmar/cancelar. |
| **Acción** | Confirmar o cancelar. |
| **Respuesta** | Ejecuta acción o cierra sin cambios. |
| **Estados** | Oculto, visible, confirmando, error. |
| **Validaciones** | N/A. |
| **Accesibilidad** | Foco atrapado, anuncio modal, botones claros. |
| **Origen de datos** | Acción local/UI. |
| **Decisión frente a web** | Modal móvil evita clicks accidentales. |

### 5.4 Tabla controles web vs. móviles

| Necesidad | Control web típico | Control móvil SAID | Justificación |
|---|---|---|---|
| Seleccionar categoría | `<select>`/dropdown | Bottom sheet (CMP-01) | Mejor área táctil, scroll y contexto. |
| Fecha vencimiento | `<input type="date">` | DatePicker nativo (CMP-02) | Ergonomía móvil, formato local, menos errores. |
| Prioridad (3 opciones) | Radio/select | Chips segmentados (CMP-03) | Pocas opciones, selección rápida con pulgar. |
| Filtro estado | Tabs/checkboxes | Chips horizontales (CMP-04) | Visibilidad inmediata y toque simple. |
| Activar modo oscuro | Checkbox/toggle web | Switch nativo (CMP-05) | Patrón móvil conocido. |
| Color categoría | Input color | Paleta 7 swatches (CMP-06) | Evita colores inválidos y acelera selección. |
| Completar tarea | Checkbox pequeño | Círculo táctil grande (CMP-07) | Área táctil adecuada y feedback visual. |
| Búsqueda | Input texto | SearchBar con limpiar (CMP-08) | Uso rápido, teclado apropiado. |

### 5.5 Observaciones al diseño (5.4)

| # | Observación | Riesgo | Recomendación | Decisión propuesta |
|---|---|---|---|---|
| 1 | Leyenda de Calendario invierte MEDIA/BAJA respecto a Inicio/Tareas/Seguimiento. | Confusión. | Unificar: **ALTA rojo, MEDIA verde, BAJA naranja**. | Aplicar S-05. |
| 2 | Marcadores de Calendario usan más colores que la leyenda de 3 prioridades. | Inaccesibilidad/ambigüedad. | Color por prioridad + indicador no solo color (número/borde/formas). | S-05; validar con Figma. |
| 3 | “Categorías” en Configuración parecen notas; Notas usan puntos de color similares. | Modelo de datos ambiguo. | Una sola entidad Categoría (`/api/categorias`) para tareas y notas. | S-01, **requiere confirmación**. |
| 4 | Botón “+” en Configuración ambiguo junto a `+Crear`. | Acción redundante/confusa. | Eliminarlo o hacerlo equivalente a `+Crear categoría`. | S-06. |
| 5 | Solo existe diseño oscuro; hay toggle “Modo oscuro”. | Expectativa de tema claro no cubierta. | V1: tema oscuro; toggle local preparado; tema claro *Could*. | S-03, **requiere confirmación**. |
| 6 | “Notificaciones” y “Tema” en Perfil sin respaldo backend claro. | Falsa expectativa funcional. | Tema local; Notificaciones navega a P-09/API existente. | S-04, **requiere confirmación**. |
| 7 | Faltan pantallas de entrada/formulario/confirmación/estados. | MVP incompleto y no testeable. | Diseñar pantallas derivadas con mismo estilo visual y marcarlas. | Incluidas en 04–06. |
## 06 · Catálogo de componentes

### 6.1 Catálogo consolidado

| Código | Componente | Reutilización | Pantallas | Control táctil / justificación | Estados | Ficha |
|---|---|---|---|---|---|---|
| CAT-01 | `Header` | Alta | Todas principales | Botones hamburguesa/+ con área ≥48dp | normal, acción activa, oculto | — |
| CAT-02 | `StatCard` | Media | Inicio | Tarjeta informativa, no requiere gesto complejo | carga, valor, vacío/0 | — |
| CAT-03 | `TaskCard` | Alta | Inicio, Tareas, Recordatorios, Calendario | Toda la tarjeta tocable; círculo completar separado | normal, completada, cargando, error | — |
| CAT-04 | `PriorityBadge` | Alta | TaskCard, Detalle, Seguimiento | Solo lectura; texto+color | alta/media/baja | — |
| CAT-05 | `CategoryPicker` | Alta | Form tarea, Form nota | Bottom sheet, opciones grandes | cerrado, abierto, cargando, vacío, error, seleccionado | CMP-01 |
| CAT-06 | `DateField + DatePicker` | Alta | Form tarea, Form notificación | Picker nativo | vacío, valor, abierto, inválido | CMP-02 |
| CAT-07 | `PriorityChips` | Media | Form tarea | Chips grandes, opción única | seleccionado/no seleccionado | CMP-03 |
| CAT-08 | `FilterChips` | Alta | Tareas, Recordatorios | Chips horizontales táctiles | activo, inactivo | CMP-04 |
| CAT-09 | `ThemeSwitch` | Baja | Configuración/Perfil | Switch nativo | on/off/disabled | CMP-05 |
| CAT-10 | `CategoryColorPalette` | Media | Configuración | Swatches ≥44dp con borde selección | seleccionado/no seleccionado/foco | CMP-06 |
| CAT-11 | `CompleteTaskButton` | Alta | TaskCard/Detalle | Círculo ≥44/48, separado del onPress tarjeta | pendiente, loading, completada, error | CMP-07 |
| CAT-12 | `SearchBar` | Media | Tareas, Notas | Input alto táctil, botón limpiar | vacío, texto, foco, sin resultados | CMP-08 |
| CAT-13 | `ConfirmDialog` | Alta | Eliminar/cerrar sesión | Botones grandes, separación destructivo/neutral | oculto, visible, confirmando | CMP-09 |
| CAT-14 | `EmptyState` | Alta | Todas con datos | CTA grande opcional | vacío por contexto | — |
| CAT-15 | `ErrorState` | Alta | Todas con API | Botón “Reintentar” grande | error red, 5xx, timeout | — |
| CAT-16 | `LoadingSkeleton` | Alta | Todas con carga | No interactivo; evita layout shift | loading | — |

### 6.2 Justificación de controles táctiles y estados

- **Táctil:** todos los controles interactivos respetan RNF-01 (≥44pt/48dp), espaciado entre acciones destructivas y seguras, y ubicación principal en zona alcanzable.
- **No solo color:** prioridad, selección de color y marcadores usan texto/borde/icono/forma complementaria.
- **Estados obligatorios:** `loading`, `empty`, `error`, `success` en pantallas de datos; `disabled/loading` en acciones mutantes; `validation` en formularios.
- **Feedback:** toasts/snackbars para éxito; inline para validación; diálogo para acciones destructivas; reversión optimista en completar tarea si falla API.
## 07 · Matriz de integración (Fase 6)

**Convenciones**
- **Origen:** `API` = endpoint existente en backend verificado; `BRECHA` = no existe en backend, se propone; `MOCK` = datos simulados locales mientras exista brecha; `LOCAL` = cálculo/preferencia en dispositivo.
- **Datos calculados en dispositivo** se marcan explícitamente.
- **JSON simulado** se etiqueta como `SIMULADO - NO BACKEND`.
- Todas las operaciones protegidas envían `Authorization: Bearer <token>` desde cliente HTTP único. `401` → limpiar sesión segura y navegar a Login.

### 7.1 Matriz de operaciones

| Código | HU | Método | Endpoint | Parámetros | Cuerpo (ejemplo) | Respuesta esperada (ejemplo) | Pantalla consumidora | Carga | Error | Seguridad | Prueba |
|---|---|---|---|---|---|---|---|---|---|---|---|
| API-01 | HU-01 | POST | `/api/auth/registro` | — | `{"nombre_usuario":"Ana","apellido_usuario":"Pérez","correo_usuario":"ana@mail.com","contrasena":"123456"}` | `{"access_token":"jwt","token_type":"bearer","usuario":{"id_usuario":1,...}}` | P-01b Registro | Botón “Registrarme” disabled + spinner | 400/409 validación/correo existente; red: mensaje + conservar datos | Público; contraseña no se loguea; HTTPS prod | Registrar válido; correo duplicado; contraseña < 6. |
| API-02 | HU-02 | POST | `/api/auth/login` | — | `{"correo_usuario":"ana@mail.com","contrasena":"123456"}` | `{"access_token":"jwt","usuario":{...}}` | P-01 Login | Spinner en botón | 401 credenciales; red/timeout: reintentar | Token a SecureStore; no persistir contraseña | Login válido, inválido, sin red. |
| API-03 | HU-13 | GET | `/api/auth/perfil` | — | — | `{"id_usuario":1,"nombre_usuario":"Ana","apellido_usuario":"Pérez","correo_usuario":"ana@mail.com","rol":"estudiante","estado":"activo","fecha_registro":"..."}` | P-07 Perfil, bootstrap | Skeleton perfil | 401 sesión expirada; 5xx reintentar | JWT Bearer | Abrir perfil con sesión válida; forzar 401. |
| API-04 | HU-13 | PUT | `/api/auth/perfil` | — | `{"nombre_usuario":"Ana","apellido_usuario":"Pérez","correo_usuario":"ana@mail.com"}` | Usuario actualizado | P-07a Editar perfil | Guardar con spinner | 400 correo inválido/duplicado; red conservar datos | JWT; validar campos | Editar válido; correo inválido; cancelar. |
| API-05 | HU-03, HU-04 | GET | `/api/tareas` | `estado?`, `prioridad?`, `id_tipo_tarea?`, `buscar?` | — | `[{"id_tarea":1,"categoria":"Inglés","color_categoria":"#...","titulo":"Reading","prioridad":"alta","estado":"pendiente","fecha_vencimiento":"2026-11-09T..."}]` | P-02 Inicio (pendientes), P-03 Tareas | Skeleton lista | Vacío controlado; 5xx/red reintentar | JWT; solo datos del usuario | Filtros combinados; búsqueda sin resultados. |
| API-06 | HU-05 | POST | `/api/tareas` | — | `{"id_tipo_tarea":1,"titulo":"Reading","descripcion":"...","fecha_vencimiento":"2026-11-09T12:00:00Z","prioridad":"alta","estado":"pendiente"}` | `TareaRespuesta` creada | P-03b Crear tarea | Guardar disabled+spinner | 400 validación; 401; red conservar formulario | JWT | Crear válida; sin título; sin fecha. |
| API-07 | HU-06 | GET | `/api/tareas/{id}` | `id_tarea` path | — | `TareaRespuesta` completa | P-03a Detalle tarea | Skeleton detalle | 404 no encontrada; 403 ajena; 401 | JWT + ownership backend | Abrir detalle existente; id inexistente. |
| API-08 | HU-06 | PUT | `/api/tareas/{id}` | `id_tarea` path | `{"titulo":"Nuevo","fecha_vencimiento":"...","prioridad":"media"}` (parcial) | `TareaRespuesta` actualizada | P-03b Editar tarea | Guardar spinner | 400/404/401; red conservar cambios | JWT | Editar parcial; dato inválido. |
| API-09 | HU-07 | PATCH | `/api/tareas/{id}/estado` | `id_tarea` path | `{"estado":"terminada","observacion":"Completada desde móvil"}` | `TareaRespuesta` con estado nuevo | P-03 Tareas, P-03a Detalle | Círculo/loading por item | Error revierte estado visual; 401 | JWT | Completar tarea; simular fallo y verificar reversión. |
| API-10 | HU-06 | DELETE | `/api/tareas/{id}` | `id_tarea` path | — | `204 No Content` | P-03a Detalle (D-01) | Confirmando/eliminando | 404/401/red: no borrar localmente sin confirmación servidor | JWT; confirmación UI | Eliminar confirmada; cancelar; error red. |
| API-11 | HU-08 | GET | `/api/tareas/calendario` | `anio`, `mes` (1–12) | — | `[TareaRespuesta...]` del mes | P-05 Calendario | Skeleton mes/lista | 400 mes inválido; red reintentar | JWT | Cambiar mes; mes sin tareas. |
| API-12 | HU-03 | GET | `/api/tareas/dashboard/resumen` | — | — | `{"pendientes":5,"en_proceso":2,"terminadas":8,"proximas_3_dias":1,"total":15}` | P-02 Inicio | Skeleton métricas | Red/error reintentar | JWT | Comparar contadores con tareas reales. |
| API-13 | HU-03, HU-09 | GET | `/api/tareas/recordatorios/proximos` | `dias` (1–30, def. 3) | — | `[TareaRespuesta...]` no terminadas próximas | P-02 Inicio, P-04 Recordatorios | Skeleton lista | Rango inválido: usar default 3; red reintentar | JWT | Chips 1/3/7/15; rango vacío. |
| API-14 | HU-11, HU-05 | GET | `/api/categorias` | — | — | `[{"id_tipo_tarea":1,"descripcion":"Inglés","color_categoria":"#0001F0","fecha_creacion":"...","total_tareas":3}]` | P-10 Configuración, P-03b, P-06a, CMP-01 | Skeleton lista/selector | Vacío crear categoría; red reintentar | JWT | Listar categorías; selector vacío. |
| API-15 | HU-11 | POST | `/api/categorias` | — | `{"descripcion":"Matemáticas","color_categoria":"#1A4BFF"}` | `CategoriaRespuesta` | P-10 Configuración | Botón crear spinner | 400 nombre vacío/color inválido; duplicado si aplica | JWT | Crear válida; nombre vacío. |
| API-16 | HU-11 | PUT | `/api/categorias/{id}` | `id_tipo_tarea` path | `{"descripcion":"Inglés II","color_categoria":"#FF3B30"}` | `CategoriaRespuesta` | P-10 Configuración | Guardar spinner | 404/400/red | JWT | Editar color/nombre. |
| API-17 | HU-11 | DELETE | `/api/categorias/{id}` | `id_tipo_tarea` path | — | `204 No Content` | P-10 Configuración (D-02) | Confirmando | Si está en uso, mostrar advertencia/error comprensible | JWT; confirmación | Eliminar sin uso; intentar en uso. |
| API-18 | Notif. | GET | `/api/notificaciones` | `solo_activas` (def. true) | — | `[{"id_notificacion":1,"id_tarea":10,"titulo_tarea":"Reading","fecha":"...","texto":"Recordar","activa":true,"periodicidad":"una_vez"}]` | P-09 Notificaciones | Skeleton/empty ilustración | Vacío: estado Figma; red reintentar | JWT | Listar activas/todas. |
| API-19 | Notif. | POST | `/api/notificaciones` | — | `{"id_tarea":10,"fecha":"2026-11-08T08:00:00Z","texto":"Recordar entrega","periodicidad":"una_vez"}` | `NotificacionRespuesta` | P-04a Form notificación | Guardar spinner | 400 validación; tarea inexistente | JWT | Crear aviso válido; tarea faltante. |
| API-20 | Notif. | PUT | `/api/notificaciones/{id}` | `id_notificacion` path | `{"texto":"Nuevo","activa":false}` | `NotificacionRespuesta` | P-09 / P-04a editar | Guardar spinner | 404/400 | JWT | Desactivar notificación. |
| API-21 | Notif. | DELETE | `/api/notificaciones/{id}` | `id_notificacion` path | — | `204 No Content` | P-09 (D-04) | Confirmando | 404/red | JWT; confirmación | Eliminar notificación. |
| API-22 | HU-10 | GET | `/api/historial` | — | — | `[{"id_historial":1,"id_tarea":10,"titulo_tarea":"Reading","prioridad":"alta","estado":"terminada","fecha":"...","observacion":"..."}]` | P-08 Seguimiento | Skeleton tarjetas/bitácora | Vacío: contadores 0; red reintentar | JWT | Ver historial tras cambiar estado. |
| API-23 | HU-06/HU-10 | GET | `/api/historial/tarea/{id}` | `id_tarea` path | — | `[HistorialRespuesta...]` | P-03a Detalle tarea | Skeleton sección historial | Vacío mensaje local; 404 tarea | JWT | Abrir detalle con/sin historial. |
| API-24 | HU-06 | GET/POST/DELETE | `/api/tareas/{id}/notas`, `/api/tareas/{id}/notas/{id_nota}` | `id_tarea`, `id_nota` | POST: `{"nota":"Repasar unidad 2"}` | `[{"id_nota":1,"id_tarea":10,"nota":"...","fecha_creacion":"..."}]` | P-03a Detalle tarea | Sección cargando | 400 nota vacía/>500; 404 | JWT | Crear/eliminar nota de tarea. |

### 7.2 Brechas y operaciones propuestas (mock/simulado)

| Código | HU | Método | Endpoint propuesto | Parámetros | Cuerpo (SIMULADO - NO BACKEND) | Respuesta esperada (SIMULADO - NO BACKEND) | Pantalla consumidora | Carga | Error | Seguridad | Prueba |
|---|---|---|---|---|---|---|---|---|---|---|---|
| G1-01 | HU-12 | GET | `/api/notas` | `buscar?`, `id_tipo_tarea?` | — | `[{"id_nota":101,"id_usuario":1,"titulo":"Apuntes de Python","contenido":"Listas y diccionarios...","id_tipo_tarea":2,"categoria":"Python","color_categoria":"#34C759","fecha_creacion":"2026-11-07T10:00:00Z","fecha_actualizacion":"2026-11-07T10:00:00Z"}]` | P-06 Notas | Skeleton lista | Vacío/error mock | Futuro JWT; mock local sin red | Listar mock; búsqueda sin resultados. |
| G1-02 | HU-12 | POST | `/api/notas` | — | `{"titulo":"Apuntes","contenido":"...","id_tipo_tarea":2}` | `NotaRespuesta` simulada con id temporal | P-06a Crear nota | Guardar spinner | Validación título/contenido | Mock local | Crear nota válida; título vacío. |
| G1-03 | HU-12 | PUT | `/api/notas/{id}` | `id_nota` path | `{"titulo":"Apuntes editados","contenido":"..."}` | `NotaRespuesta` simulada | P-06a Editar nota | Guardar spinner | 404 mock | Mock local | Editar nota. |
| G1-04 | HU-12 | DELETE | `/api/notas/{id}` | `id_nota` path | — | `204` simulado | P-06 (D-03) | Confirmando | Error simulado | Mock local | Eliminar nota confirmada. |
| G2-01 | HU-13/G-2 | PUT | `/api/auth/contrasena` | — | `{"contrasena_actual":"123456","contrasena_nueva":"654321"}` | `{"mensaje":"Contraseña actualizada"}` **SIMULADO - NO BACKEND** | P-07 (futuro) / no V1 | — | — | JWT; no persistir contraseñas | **No implementar en V1** salvo decisión. |

### 7.3 Datos del servidor vs. calculados en dispositivo

| Dato | Origen | Cálculo/uso en dispositivo | Pantalla |
|---|---|---|---|
| `pendientes`, `en_proceso`, `terminadas`, `proximas_3_dias`, `total` | Servidor: API-12 | Se muestran directo; no recalcular salvo refresco. | P-02 |
| Listas de tareas por filtro/estado/búsqueda | Servidor: API-05/API-13 | Filtrado visual adicional solo sobre colección ya cargada cuando aplique; fuente de verdad servidor. | P-02, P-03, P-04, P-05 |
| Conteo “Registro de historial” | **Calculado en dispositivo** | `historial.length` tras API-22. | P-08 |
| Conteo “Cambios a en proceso” | **Calculado en dispositivo** | Filtrar `historial` donde `estado === "en_proceso"`. | P-08 |
| Conteo “Cambios a Terminada” | **Calculado en dispositivo** | Filtrar `historial` donde `estado === "terminada"`. | P-08 |
| “Bitácora más reciente” | Servidor + orden local | API-22 ya viene ordenada DESC; UI toma más recientes. | P-08 |
| Marcadores de calendario por día | Servidor: API-11 | Agrupar tareas por fecha en cliente; asignar indicador por prioridad. | P-05 |
| Formato fecha visual `dd/mm/aaaa` | Servidor entrega ISO 8601 | Formateo en util `formatDate`. | Todas |
| Tema oscuro/claro | **Local** (S-03) | Persistencia en AsyncStorage; no backend. | P-07, P-10, app |
| Notas independientes | **MOCK local** mientras G-1 | CRUD simulado en `noteService` mock. | P-06, P-06a |
## 08 · Backlog (Fase 7)

### 8.1 Definition of Done (DoD)

Una tarea se considera **Terminada** solo si cumple:
1. Código/artefacto implementado según alcance de la tarea.
2. Cumple criterios de aceptación/HU relacionados.
3. Sin `fetch` directo en pantallas (si aplica código).
4. Maneja estados carga/vacío/error/éxito cuando aplica.
5. Validada en emulador/teléfono Android o con evidencia de revisión.
6. Sin credenciales/secretos hardcodeados; usa env/secure storage.
7. Revisada contra Figma/diseño aprobado y diferencias conscientes documentadas.
8. Evidencia registrada (captura, video corto, PR, commit, checklist o prueba).

### 8.2 Backlog por tareas

| Código | Nombre | HU | Descripción | Prioridad | Responsable | Dependencias | Estimación | Criterios de finalización | Evidencia |
|---|---|---|---|---|---|---:|---:|---|---|
| T-01 | Crear proyecto Expo TS | Transversal | Inicializar app Expo con TypeScript, estructura `src/`, Git, scripts básicos. | Must | Dev móvil | — | 3h | Proyecto inicia en Android; estructura creada. | Captura app corriendo + árbol carpetas. |
| T-02 | Configurar tema y tokens | Transversal | Implementar `theme/` con colores, tipografía, spacing, radius, touch min. | Must | Dev móvil/UI | T-01 | 3h | No hay colores sueltos en componentes base; tokens documentados. | Archivo theme + captura. |
| T-03 | Configurar env y cliente HTTP | HU-02 | Crear `config/env.ts`, cliente Axios/fetch con baseURL, timeout y manejo de errores. | Must | Dev móvil | T-01 | 3h | `EXPO_PUBLIC_API_URL` configurable; cliente único funciona. | Prueba request a `/api/salud`. |
| T-04 | Interceptor auth y 401 | HU-02, HU-13 | Agregar token Bearer, manejo 401, limpieza de sesión y redirección a Login. | Must | Dev móvil | T-03 | 3h | 401 fuerza logout y navegación a Login. | Video/prueba con token inválido. |
| T-05 | Tipos TS y modelos | Transversal | Definir interfaces para Usuario, Tarea, Categoria, Notificacion, Historial, Resumen. | Must | Dev móvil | T-01 | 2h | Tipos alineados a esquemas backend; typecheck pasa. | Archivo types + `tsc`. |
| T-06 | Navegación base | Transversal | Implementar RootNavigator, AuthStack, AppDrawer, MainTabs, guards. | Must | Dev móvil | T-01, T-04 | 5h | Flujo bootstrap/login/app funciona. | Video navegación. |
| T-07 | Componentes base de estado | Transversal | Crear LoadingSkeleton, EmptyState, ErrorState, ConfirmDialog. | Must | Dev móvil/UI | T-02 | 4h | Reutilizables en al menos 2 pantallas. | Capturas componentes. |
| T-08 | Componentes UI núcleo | HU-03, HU-04 | Crear Header, StatCard, TaskCard, PriorityBadge, FilterChips, SearchBar. | Must | Dev móvil/UI | T-02 | 5h | Componentes fieles al diseño y táctiles. | Capturas vs Figma. |
| T-09 | Login | HU-02 | Pantalla login, validación, authService.login, guardar token en SecureStore. | Must | Dev móvil | T-03, T-04, T-06 | 4h | Credenciales válidas entran; inválidas muestran error. | Prueba CA-01..03 HU-02. |
| T-10 | Registro | HU-01 | Pantalla registro, validaciones, authService.registro, auto-login. | Must | Dev móvil | T-09 | 3h | Registro crea cuenta y navega a Inicio. | Prueba HU-01. |
| T-11 | AuthContext y bootstrap | HU-02, HU-13 | Cargar sesión al iniciar, exponer user/logout/refresh. | Must | Dev móvil | T-04, T-09 | 3h | App abre en Inicio si token válido. | Prueba reinicio app. |
| T-12 | Service/Hook categorías | HU-11 | CRUD categorías contra API-14..17. | Must | Dev móvil | T-03, T-05 | 3h | Lista/crea/edita/elimina categoría. | Prueba API. |
| T-13 | Service/Hook tareas | HU-04..07 | Implementar list/get/create/update/delete/patch estado. | Must | Dev móvil | T-03, T-05 | 5h | CRUD y cambio estado operativos. | Pruebas endpoints. |
| T-14 | Pantalla Inicio | HU-03 | Consumir resumen, pendientes y próximas 3 días; render métricas y listas. | Must | Dev móvil | T-07, T-08, T-13 | 5h | Contadores y secciones coinciden con API. | Captura + comparación API. |
| T-15 | Estados y refresh Inicio | HU-03 | Pull-to-refresh, vacío, error, skeleton. | Must | Dev móvil | T-14 | 2h | Reintentar recupera datos; vacío visible. | Prueba sin datos/red. |
| T-16 | Pantalla Tareas lista | HU-04 | Lista con SearchBar, FilterChips, TaskCard, completar. | Must | Dev móvil | T-08, T-13 | 5h | Filtros y búsqueda funcionan. | Video filtros. |
| T-17 | Hook filtro tareas | HU-04 | Conservar colección original y derivar filtrada. | Must | Dev móvil | T-13 | 2h | Limpiar filtro restaura lista. | Prueba unitaria/manual. |
| T-18 | Formulario crear tarea | HU-05 | Pantalla P-03b crear con CategoryPicker, DatePicker, PriorityChips. | Must | Dev móvil | T-12, T-13, T-07 | 5h | Crea tarea válida y aparece en lista. | Prueba HU-05. |
| T-19 | Formulario editar tarea | HU-06 | Reutilizar P-03b en modo edición con precarga. | Must | Dev móvil | T-18 | 3h | Edita y refleja cambios. | Prueba HU-06. |
| T-20 | Detalle tarea | HU-06 | Pantalla P-03a con datos, notas de tarea, historial tarea, acciones. | Must | Dev móvil | T-13 | 5h | Muestra detalle completo y acciones. | Captura detalle. |
| T-21 | Eliminar tarea con confirmación | HU-06 | D-01 ConfirmDialog + DELETE. | Must | Dev móvil | T-20, T-07 | 2h | Cancelar no elimina; confirmar elimina. | Prueba HU-06 CA-03. |
| T-22 | Cambiar estado tarea | HU-07 | PATCH estado desde tarjeta/detalle con reversión en error. | Must | Dev móvil | T-16, T-20 | 3h | Estado cambia y se revierte si falla. | Prueba HU-07. |
| T-23 | Calendario mensual | HU-08 | Grid mensual, navegación mes, marcadores, leyenda corregida. | Must | Dev móvil | T-13, T-07 | 5h | Carga tareas por mes y selecciona día. | Prueba HU-08. |
| T-24 | Lista tareas por día en calendario | HU-08 | Sección tareas del día seleccionado y estado vacío. | Must | Dev móvil | T-23 | 2h | Día sin tareas muestra EmptyState. | Captura. |
| T-25 | Recordatorios próximos | HU-09 | Chips 1/3/7/15 y lista desde API-13. | Must | Dev móvil | T-13, T-08 | 3h | Cambiar rango actualiza resultados. | Prueba HU-09. |
| T-26 | Notificaciones API | Notif. | Listar/crear/editar/desactivar/eliminar notificaciones. | Should | Dev móvil | T-03, T-05 | 5h | CRUD API-18..21 funcional. | Prueba endpoints. |
| T-27 | Pantalla Notificaciones | Notif. | UI vacía Figma y lista de notificaciones. | Should | Dev móvil | T-26, T-07 | 3h | Estado vacío igual a diseño; lista operativa. | Captura. |
| T-28 | Historial/Seguimiento service | HU-10 | Consumir API-22 y calcular conteos en dispositivo. | Should | Dev móvil | T-03, T-05 | 2h | Conteos correctos según historial. | Prueba cálculo. |
| T-29 | Pantalla Seguimiento | HU-10 | Tarjetas resumen y bitácora reciente. | Should | Dev móvil | T-28, T-07 | 3h | Muestra total, en proceso, terminada y bitácora. | Captura. |
| T-30 | Configuración categorías UI | HU-11 | Input nombre, paleta 7 colores, crear, lista con eliminar. | Must | Dev móvil | T-12, T-07 | 4h | Crear/eliminar categoría desde UI. | Prueba HU-11. |
| T-31 | Editar categoría | HU-11 | Permitir editar nombre/color usando API-16. | Should | Dev móvil | T-30 | 2h | Cambios persisten y se ven en selectores. | Prueba. |
| T-32 | Validación eliminación categoría en uso | HU-11, RN-06 | Confirmación y manejo de error comprensible. | Must | Dev móvil | T-30 | 2h | Usuario recibe advertencia; no hay crash. | Prueba caso en uso. |
| T-33 | Mock notas independientes | HU-12, G-1 | Crear `noteService` mock con CRUD y datos etiquetados. | Should | Dev móvil | T-05 | 3h | CRUD local funciona; fuente marcada mock. | Prueba UI. |
| T-34 | Pantallas Notas | HU-12 | P-06 lista/búsqueda y P-06a crear/editar. | Should | Dev móvil | T-33, T-07 | 4h | Crear/listar/buscar nota mock. | Captura. |
| T-35 | Perfil ver | HU-13 | Cargar API-03 y mostrar avatar/nombre/correo/opciones. | Must | Dev móvil | T-11, T-07 | 2h | Datos reales del usuario visibles. | Captura. |
| T-36 | Editar perfil | HU-13 | P-07a con PUT API-04 y validación. | Must | Dev móvil | T-35 | 3h | Perfil actualizado persiste. | Prueba HU-13. |
| T-37 | Cerrar sesión | HU-13 | ConfirmDialog, limpiar SecureStore/contexto, ir a Login. | Must | Dev móvil | T-11, T-07 | 2h | Sesión se elimina y no vuelve a Inicio sin login. | Video. |
| T-38 | Formulario notificación/aviso | Notif. | P-04a crear/editar con tarea, fecha, texto, periodicidad. | Should | Dev móvil | T-26, T-13 | 3h | Crea notificación válida. | Prueba. |
| T-39 | Accesibilidad base | RNF-02 | Labels, roles, contraste, áreas táctiles, texto+color prioridad. | Must | Dev móvil | T-08..T-37 | 4h | TalkBack básico navega controles; badges legibles. | Checklist accesibilidad. |
| T-40 | Manejo global de errores/red | RNF-06 | Normalizar mensajes, reintentar, offline friendly. | Must | Dev móvil | T-03, T-07 | 3h | Pantallas no crashean sin API. | Prueba modo avión. |
| T-41 | Comparar con Figma | 5.4 | Revisar pantallas Figma y documentar diferencias conscientes. | Must | QA/UI/Dev | Pantallas MVP | 3h | Lista de diferencias aprobadas. | Documento comparación. |
| T-42 | Pruebas recorrido Android | 09 | Ejecutar casos de recorrido en emulador/dispositivo. | Must | QA | MVP completo | 4h | Casos críticos pasan. | Acta de prueba. |
| T-43 | README ejecución | Entrega | Documentar instalación, env, ejecución Android/físico, mock G-1. | Must | Dev móvil | T-01..T-42 | 2h | Tercero puede ejecutar con pasos. | README.md. |
| T-44 | Ajustes post-validación | 09 | Corregir hallazgos de revisión/QA. | Must | Dev móvil | T-42 | 3h | Hallazgos críticos cerrados. | Lista de fixes. |
| T-45 | Backend: endpoint notas independientes | G-1 | Diseñar/implementar `/api/notas` con título, contenido, categoría, fecha. **Tarea backend independiente**. | Should | Backend | Aprobación diseño G-1 | 8h | CRUD notas independiente funcional y documentado. | PR backend + Swagger. |
| T-46 | Reemplazar mock notas por API real | G-1 | Cambiar implementación `noteService` manteniendo contrato. | Should | Dev móvil | T-45, T-33 | 2h | UI funciona sin cambiar pantallas. | Prueba integración. |
| T-47 | Backend: cambio contraseña | G-2 | Implementar `PUT /api/auth/contrasena` si se aprueba. **Backend independiente**. | Could | Backend | Decisión producto | 4h | Endpoint seguro cambia contraseña. | PR + prueba. |
| T-48 | UI cambio contraseña | G-2 | Pantalla/formulario si se aprueba; mientras tanto estado “Próximamente”. | Won't/Could | Dev móvil | T-47 o decisión | 3h | Según decisión: implementado o marcado próximamente. | Captura. |

### 8.3 Tablero (estado inicial)

| Pendiente | Lista para iniciar | En progreso | En revisión | Terminada |
|---|---|---|---|---|
| T-01..T-48 (todos al inicio) | — | — | — | — |

### 8.4 Matriz MoSCoW

| Funcionalidad | Prioridad | Justificación | Dependencias | Incluida en MVP |
|---|---|---|---|---|
| Autenticación registro/login/sesión | Must | Sin acceso seguro no hay datos personales. | Backend auth | Sí |
| Inicio con resumen y listas | Must | Valor principal de consulta rápida móvil. | Tareas/dashboard | Sí |
| CRUD tareas + cambio estado | Must | Núcleo de SAID. | Categorías, auth | Sí |
| Calendario mensual | Must | Visualización temporal clave del diseño. | Tareas | Sí |
| Recordatorios próximos | Must | Prevención de vencimientos. | Tareas | Sí |
| Categorías CRUD | Must | Clasificación requerida por tareas/notas. | Auth | Sí |
| Perfil ver/editar/cerrar sesión | Must | Gestión de cuenta y seguridad. | Auth | Sí |
| Seguimiento/historial | Should | Aporta valor, pero no bloquea operación básica. | Historial API | Sí (versión simple) |
| Notificaciones API (listar/gestionar) | Should | Existe en backend y diseño; no push. | Notificaciones API | Sí (sin push) |
| Notas independientes | Should | Pantalla Figma existe, pero backend no; usar mock. | G-1/mock | Sí (mock) |
| Accesibilidad y estados completos | Must | Calidad mínima móvil. | UI | Sí |
| Tema claro completo | Could | Solo diseño oscuro disponible. | Theme tokens | No (V1 oscuro) |
| Cambio contraseña real | Could/Won't | No hay endpoint; requiere decisión. | G-2 | No |
| Push notifications | Won't | No hay infraestructura. | G-4 | No |
| Offline/sync | Won't | Complejidad fuera de V1. | — | No |
| Rol administrador | Won't | Fuera de usuario principal V1. | — | No |

### 8.5 MVP y orden de implementación

**MVP (V1):** HU-01..HU-11, HU-13, Notificaciones API sin push, Notas con mock G-1, estados completos, seguridad básica de token, Android.

| Etapa | Objetivo | Tareas | Salida comprobable |
|---|---|---|---|
| E1 - Fundación | Proyecto, tema, env, cliente, tipos, navegación, auth | T-01..T-11 | Login/registro y navegación protegida |
| E2 - Núcleo tareas | Componentes base, Inicio, Tareas, detalle, formulario, estado | T-07, T-08, T-12..T-22 | CRUD tareas completo en Android |
| E3 - Planificación | Calendario y recordatorios | T-23..T-25 | Vistas temporales funcionales |
| E4 - Gestión complementaria | Configuración/categorías, seguimiento, notificaciones | T-26..T-32 | Módulos de apoyo operativos |
| E5 - Perfil y notas | Perfil, logout, notas mock | T-33..T-38 | Cuenta y notas visibles |
| E6 - Calidad y entrega | Accesibilidad, errores, comparación Figma, pruebas, README, ajustes | T-39..T-44 | MVP validado y documentado |
| E7 - Brechas backend | Notas reales/cambio contraseña (si aplica) | T-45..T-48 | Integración posterior sin rehacer UI |
## 09 · Validación (Fase 8)

### 9.1 Plantilla de prueba de recorrido

| ID | Caso | HU | Precondición | Pasos | Resultado esperado | Resultado obtenido | Estado | Evidencia | Observaciones |
|---|---|---|---|---|---|---|---:|---|---|
| PR-01 | Registro válido | HU-01 | App instalada, API disponible | 1. Abrir app 2. Ir a Registro 3. Completar datos válidos 4. Guardar | Cuenta creada, token guardado, navega a Inicio | | Pendiente | | |
| PR-02 | Login inválido | HU-02 | Usuario existe | 1. Ingresar credenciales erróneas 2. Pulsar iniciar sesión | Mensaje claro, permanece en Login | | Pendiente | | |
| PR-03 | Resumen Inicio | HU-03 | Usuario con tareas | 1. Login 2. Abrir Inicio | Muestra 4 métricas y listas | | Pendiente | | |
| PR-04 | Crear tarea | HU-05 | Categoría existente | 1. Tareas > + 2. Completar campos 3. Guardar | Tarea aparece en lista/calendario | | Pendiente | | |
| PR-05 | Validación tarea | HU-05 | Formulario abierto | 1. Dejar título vacío 2. Guardar | Error inline, no envía | | Pendiente | | |
| PR-06 | Completar tarea | HU-07 | Tarea pendiente | 1. Tocar círculo completar | Estado termina; historial registra cambio | | Pendiente | | |
| PR-07 | Filtro/búsqueda | HU-04 | Varias tareas | 1. Buscar texto 2. Aplicar chip estado | Lista se filtra; sin resultados muestra vacío | | Pendiente | | |
| PR-08 | Calendario por mes | HU-08 | Tareas con fechas | 1. Abrir Calendario 2. Cambiar mes 3. Tocar día | Muestra marcadores y tareas del día | | Pendiente | | |
| PR-09 | Recordatorios rango | HU-09 | Tareas próximas | 1. Abrir Recordatorios 2. Cambiar 1/3/7/15 días | Lista cambia según rango | | Pendiente | | |
| PR-10 | Categoría CRUD | HU-11 | Sesión activa | 1. Crear categoría 2. Ver en selector 3. Eliminar | Categoría se gestiona correctamente | | Pendiente | | |
| PR-11 | Notificaciones vacío/lista | Notif. | Sesión activa | 1. Abrir Notificaciones | Muestra vacío Figma o lista API | | Pendiente | | |
| PR-12 | Perfil y logout | HU-13 | Sesión activa | 1. Editar perfil 2. Guardar 3. Cerrar sesión | Perfil actualiza; logout vuelve a Login | | Pendiente | | |
| PR-13 | Sesión expirada | RNF-04 | Token inválido | 1. Forzar 401 | Limpia sesión y navega a Login | | Pendiente | | |
| PR-14 | Sin conexión | RNF-06 | Modo avión | 1. Abrir pantalla con API | ErrorState con reintentar, sin crash | | Pendiente | | |
| PR-15 | Nota mock | HU-12, G-1 | App en V1 | 1. Abrir Notas 2. Crear nota | Nota aparece; origen mock documentado | | Pendiente | | |

### 9.2 Revisión de consistencia

| Área | Criterio de revisión | Resultado | Hallazgos | Acción |
|---|---|---|---|---|
| HU ↔ Pantallas | Toda HU tiene al menos una pantalla/flujo | ✔ (diseño) | HU-12 depende de mock G-1 | Mantener etiqueta mock hasta T-45/T-46. |
| Pantallas ↔ Requisitos | Toda pantalla responde a HU o estado necesario | ✔ | Derivadas agregadas por talleres | Validar en implementación. |
| API ↔ Pantalla consumidora | Todo endpoint usado tiene consumidor; todo consumidor tiene fuente | ✔ | G-1/G-2 sin backend | Mock/brecha registrada. |
| Tareas ↔ Implementación | Toda tarea del backlog tiene criterio verificable | ✔ | — | Ejecutar en orden de dependencias. |
| Criterios comprobables | CA y pruebas tienen pasos/resultados esperados | ✔ | PR pendientes de ejecución | Ejecutar en Etapa 2/E6. |
| Diseño Figma ↔ UI | Distribución, textos, colores, iconos, espaciados | Parcial | No se pudo inspeccionar JPEG exacto | T-41 comparación visual obligatoria. |
| Seguridad | Token seguro, 401, sin secretos | ✔ (diseño) | Implementar en T-03/T-04/T-11 | Revisar en code review. |
| Accesibilidad | Áreas táctiles, texto+color, labels | ✔ (diseño) | Validar TalkBack en Android | T-39/T-42. |

### 9.3 Acta de aprobación (plantilla)

| Campo | Detalle |
|---|---|
| **Proyecto** | SAID — App móvil React Native + Expo |
| **Etapa** | Etapa 1 — Análisis y diseño / Etapa 2 — MVP (usar según momento) |
| **Fecha** | ____/____/______ |
| **Participantes** | Aprendiz, instructor, evaluador/QA, desarrollador |
| **Alcance revisado** | Secciones 01–09, diagramas, backlog, matriz API, diseño Figma y derivadas |
| **Resultado** | ☐ Aprobado ☐ Aprobado con ajustes ☐ Rechazado |
| **Observaciones** | |
| **Ajustes solicitados** | |
| **Responsables** | |
| **Fecha compromiso** | |
| **Firma/confirmación** | |

---

## Consolidación de diagramas obligatorios

| Diagrama requerido | Ubicación | Estado |
|---|---|---:|
| Arquitectura general | 3.9 “Arquitectura general” | ✔ |
| Árbol de componentes | 3.9 “Árbol de componentes” | ✔ |
| Flujo de consulta | 3.9 “Flujo de consulta” | ✔ |
| Flujo de filtrado | 3.9 “Flujo de filtrado” | ✔ |
| Diagrama de secuencia (seleccionar tarea y ver detalle) | 3.9 “Diagrama de secuencia” | ✔ |
| Diagrama de estados (cargando/datos/error/sin resultados) | 3.9 “Diagrama de estados” | ✔ |
| Flujo de navegación | 3.9 “Flujo de navegación” + 4.2 detallado | ✔ |

---

## Reflexión final (individual, para el aprendiz) — NO RESPONDIDA

Preguntas extraídas de la **Sección 12** de `Del dato a la arquitectura de una aplicación móvil.pdf` (texto extraído en `docs/pdf_extracts/`). **No deben responderse por la IA; son para el aprendiz.**

1. **¿Por qué es importante analizar los datos antes de comenzar a programar?**  
   _Respuesta del aprendiz:_ 

2. **¿Qué problemas podrían aparecer si toda la lógica se implementa dentro de un único componente?**  
   _Respuesta del aprendiz:_ 

3. **¿Qué ventajas tiene separar servicios, hooks y componentes?**  
   _Respuesta del aprendiz:_ 

4. **¿Por qué es importante definir la comunicación entre componentes antes de desarrollarlos?**  
   _Respuesta del aprendiz:_ 

5. **¿Qué decisiones técnicas fueron las más difíciles de tomar?**  
   _Respuesta del aprendiz:_ 

6. **¿Qué problemas de mantenimiento podrían evitarse con una buena arquitectura?**  
   _Respuesta del aprendiz:_ 

7. **¿Qué información adicional necesitarías para pasar del mock a una API REST real?**  
   _Respuesta del aprendiz:_ 

> Condición metodológica del taller: **“No se acepta código como sustituto del análisis.”** 

---

## Supuestos, brechas y preguntas abiertas (cierre Etapa 1)

### Supuestos activos
- **S-01 a S-09** vigentes. Los más sensibles: S-01 (categoría única), S-02 (contraseña Won’t V1), S-03 (tema claro Could), S-04 (notificaciones API sin push), S-05 (leyenda calendario corregida).

### Brechas abiertas
| ID | Brecha | Impacto | Tratamiento V1 | Tarea backlog |
|---|---|---|---|---|
| G-1 | Notas independientes sin backend | Pantalla P-06 no persistente real | Mock etiquetado, contrato propuesto | T-33, T-34, T-45, T-46 |
| G-2 | Cambiar contraseña sin endpoint | Opción perfil incompleta | “Próximamente”/Won’t salvo decisión | T-47, T-48 |
| G-3 | Preferencias tema/notificaciones sin backend | Expectativa de configuración | Tema local; notificaciones API existentes | T-30, T-37 |
| G-4 | Push notifications | Sin avisos OS | Fuera de V1; solo listado API | — |

### Preguntas abiertas antes de aprobar Etapa 1
1. ¿Confirmas S-01 a S-09? (o indica cambios puntuales).
2. ¿Puedo usar la base visual 5.1 como provisional y ajustar tokens cuando exportes el Figma?
3. ¿Notificaciones V1 incluirá crear/editar/eliminar aviso desde app (API-19..21) o solo listar (API-18)?
4. ¿Cambio de contraseña queda “Próximamente” (S-02) o entra a V1 con mock/brecha?
5. ¿Puedes pegar las 7 preguntas exactas de la sección 12 del taller de arquitectura para dejarlas en el documento final?

---

## Checklist de autochequeo — Etapa 1, cierre 07–09

| Ítem | Estado | Observación |
|---|---:|---|
| Cada HU tiene pantalla(s), API y tareas | ✔ | HU-01..HU-13 mapeadas en 02, 07 y 08. |
| Cada pantalla responde a una HU o a un estado necesario | ✔ | P-00..P-10 + derivadas + modales cubiertos. |
| Cada endpoint usado existe en la sección 6 o está marcado como BRECHA con mock | ✔ | API-01..24 verificados; G1-01..G2-01 marcados como BRECHA/SIMULADO. |
| Las 10 pantallas del Figma están cubiertas y las derivadas están marcadas como tales | ✔ | Figma P-02..P-10; derivadas P-00,P-01,P-01b,P-03a,P-03b,P-04a,P-06a,P-07a. |
| Todos los controles tienen estados definidos (carga, vacío, error, éxito) | ✔ | 5.2, 5.3, 06 y 07 incluyen estados. |
| Los criterios de aceptación son comprobables | ✔ | CA por HU + PR-01..PR-15 en 09. |
| Se respetan las reglas de diseño móvil (áreas táctiles, no solo color, teclado, áreas seguras) | ✔ | RNF-01/02/05, tokens, CMP y backlog T-39 lo exigen. |
| Las observaciones al diseño (5.4) y los supuestos están listados | ✔ | Secciones 5.5 y cierre de supuestos/brechas. |

**Etapa 1 completada (01–09) y consolidada en `docs/Etapa1_Analisis_Diseno_SAID_Movil.md`.** No iniciaré Etapa 2 sin tu aprobación explícita: **“Aprobado, inicia la Etapa 2”**.
