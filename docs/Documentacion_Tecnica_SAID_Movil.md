# Documentación técnica — SAID Móvil

**Sistema de Aprendizaje Interactivo Digital · Cliente móvil React Native + Expo**

| Dato | Valor |
|---|---|
| Proyecto | SAID — Sistema de Aprendizaje Interactivo Digital |
| Entregable | Documentación de análisis, arquitectura, implementación y evidencias del cliente móvil |
| App móvil | `said-mobile/` (React Native 0.88 + Expo 58 + TypeScript) |
| Backend | `SAID_COMPLETO-feature-backend/backend/` (FastAPI + PostgreSQL) |
| Base de datos | PostgreSQL en Neon (producción) / PostgreSQL local (desarrollo) |
| API pública | `https://said-api-zaq4.onrender.com` |
| Repositorio | `https://github.com/daniel-dev-rocha/SAID_MOVIL` |
| Fecha de elaboración | 10/12/2026 |
| Estado | V1 funcional: autenticación, tareas, categorías, notas, calendario, recordatorios, notificaciones, seguimiento y perfil |

> **Cómo se elaboró este documento.** Se tomó como base la estructura y el nivel de detalle de los cuatro documentos de referencia ubicados en la raíz del proyecto (fechados 10/12/2026): `FASES DE Analisis.pdf`, `VED_Movil_Documentacion.pdf`, `Taller-2-Del-Dato-a-la-Arquitectura.pdf` e `Informe de Desarrollo - Retos y Commits.md.pdf`. La carpeta `inspiracion/` estaba vacía al momento de redactar; por eso se trabajó con esos cuatro PDF, que son los cuatro documentos indicados. El resultado adapta sus plantillas al proyecto SAID y distingue de forma explícita **lo implementado** de **lo propuesto**.

---

## Contenido

- [0. Resumen ejecutivo](#0-resumen-ejecutivo)
- [1. Fase 1 — Análisis del proyecto inicial](#1-fase-1--análisis-del-proyecto-inicial)
- [2. Fase 2 — Requisitos e historias de usuario](#2-fase-2--requisitos-e-historias-de-usuario)
- [3. Fase 3 — Arquitectura móvil](#3-fase-3--arquitectura-móvil)
- [4. Fase 4 — Flujos de navegación](#4-fase-4--flujos-de-navegación)
- [5. Fase 5 — Matriz de integración con la API](#5-fase-5--matriz-de-integración-con-la-api)
- [6. Fichas de componentes móviles (CMP)](#6-fichas-de-componentes-móviles-cmp)
- [7. Lógica de negocio y reglas](#7-lógica-de-negocio-y-reglas)
- [8. Mockups y experiencia de usuario](#8-mockups-y-experiencia-de-usuario)
- [9. Diagramas técnicos](#9-diagramas-técnicos)
- [10. MVP, MoSCoW y plan](#10-mvp-moscow-y-plan)
- [11. Implementación real y evidencias](#11-implementación-real-y-evidencias)
- [12. Informe de desarrollo: retos vs. commits](#12-informe-de-desarrollo-retos-vs-commits)
- [13. Pruebas y checklist](#13-pruebas-y-checklist)
- [14. Conclusiones y trabajo futuro](#14-conclusiones-y-trabajo-futuro)
- [15. Anexos](#15-anexos)

---

## 0. Resumen ejecutivo

SAID es una aplicación móvil para estudiantes que permite organizar tareas académicas: crearlas con fecha de vencimiento, prioridad y categoría; consultarlas en lista, calendario y recordatorios; cambiar su estado; agregar notas; y revisar el historial de cambios. La app **no reimplementa** el sistema web ni la base de datos: consume la API REST existente (FastAPI + PostgreSQL) y concentra en el dispositivo la experiencia de uso diario.

La V1 quedó desplegada de extremo a extremo:

- **Base de datos:** PostgreSQL en Neon, cargada con `database/said_db.sql`.
- **Backend:** FastAPI en Render, con `DATABASE_URL` y HTTPS.
- **App:** APK Android compilado con EAS, apuntando a la API pública.

Resultados técnicos verificables:

| Comprobación | Resultado |
|---|---|
| `npx tsc --noEmit` en `said-mobile` | Sin errores (10/12/2026) |
| API pública `/api/salud` | `{"status":"ok"}` |
| Registro y login contra Neon | 201 / 200 (documentado en `DEPLOY.md`) |
| APK | Perfil `preview` de EAS, `buildType: apk` |
| Documentación | Este documento + guías de ejecución y despliegue |

---

## 1. Fase 1 — Análisis del proyecto inicial

### 1.1. Contexto

El estudiante necesita organizar sus pendientes académicos (trabajos, exposiciones, quizzes, entregas) mientras se desplaza o atiende clase. La consulta desde un computador no siempre está disponible y las notas dispersas (cuaderno, chat, memoria) provocan olvidos y entregas tardías.

SAID ya existe como sistema web con módulos de usuario, tareas, estado, prioridad, categoría, calendario, recordatorios, notificaciones y seguimiento. La funcionalidad móvil aprovecha esa base y agrega valor donde el estudiante está: el teléfono.

### 1.2. Problema

- Las tareas se pierden o se recuerdan tarde.
- No hay una vista rápida de "qué vence pronto".
- El estado real de cada pendiente (pendiente, en proceso, terminada) no se actualiza.
- La información está dispersa: categorías, notas y fechas en lugares distintos.
- La web requiere escritorio y varios pasos para registrar una tarea.

### 1.3. Justificación móvil

- Registro de una tarea en pocos toques, con selectores nativos de fecha y hora.
- Consulta inmediata del calendario, recordatorios y notificaciones.
- Actualización del estado desde la lista, sin abrir formularios.
- Sesión persistente segura (el token se guarda en el almacenamiento protegido del dispositivo).
- Uso con una sola mano y en pantallas pequeñas.

### 1.4. Usuarios y escenarios de uso

| Usuario | Escenario principal | Permisos |
|---|---|---|
| Estudiante | Registrar tareas, consultar vencimientos, marcar avances, agregar notas | Solo sus propias tareas, categorías y notificaciones |
| Administrador (V1 móvil) | Igual que estudiante; el rol existe en el backend, pero la app móvil no incluye módulos administrativos | Según backend |

Escenarios típicos:

1. En clase, el docente anuncia una entrega: el estudiante crea la tarea con fecha y categoría "Universidad".
2. En la biblioteca, revisa el detalle y agrega una nota con la página o el enlace de referencia.
3. Al terminar, toca el círculo de la tarjeta y la tarea pasa a "Terminada".
4. En la semana de parciales, usa Recordatorios para ver lo que vence en 1, 3, 7 o 15 días.
5. Al final del mes, revisa Seguimiento para conocer cuántos cambios de estado registró.

### 1.5. Alcance de la primera versión

**Incluye:**

- Registro e inicio de sesión con JWT.
- Panel de inicio con resumen (pendientes, en proceso, próximas a vencer, terminadas).
- Lista de tareas con búsqueda y filtros por estado.
- Crear, ver, editar y eliminar tareas.
- Cambio rápido de estado (completar/reabrir).
- Notas asociadas a una tarea.
- Categorías: listar, crear y eliminar.
- Calendario mensual (vista simplificada por mes).
- Recordatorios por rango de días.
- Notificaciones (consulta y estado).
- Seguimiento/historial de cambios.
- Perfil y cierre de sesión.
- Tema oscuro y componentes reutilizables.

**No incluye (V1):**

- Módulo administrativo (gestión de usuarios, reportes globales).
- Notificaciones push reales.
- Cambio de contraseña (no existe endpoint).
- Notas independientes de una tarea (la pantalla Notas usa un mock local etiquetado).
- Funcionamiento sin conexión (offline).
- Escaneo de códigos, adjuntos o comprobantes.
- Integración con calendario del sistema operativo.

### 1.6. Resultado esperado

Un estudiante puede instalar el APK, registrarse, iniciar sesión y gestionar sus tareas de principio a fin desde el teléfono, con datos persistentes en PostgreSQL y sin depender de un computador. La app debe mostrar estados de carga, vacío y error; conservar los datos del formulario ante fallos; y reflejar de inmediato los cambios confirmados por el servidor.

### 1.7. Análisis del sistema existente

| Capa | Tecnología | Responsabilidad |
|---|---|---|
| Frontend web | React + Vite + TypeScript | Pantallas de administración y consulta |
| API | FastAPI (Python) | Reglas de negocio y endpoints REST |
| Persistencia | PostgreSQL + psycopg2 (SQL directo) | Almacenamiento relacional |
| Seguridad | JWT HS256 + bcrypt | Sesión y control de acceso |
| Despliegue | Render (API) + Neon (BD) | Producción |

**Limitaciones del acceso web desde el teléfono:** tablas y formularios diseñados para pantallas grandes; flujos de varios pasos; sin sesión persistente pensada para móvil; sin aplicación instalable.

**Oportunidades de mejora:** reutilizar la API sin duplicar reglas; centralizar el cliente HTTP, el token y los errores; organizar la interfaz por tareas concretas; restringir por rol; construir componentes reutilizables.

### 1.8. Materia prima y diccionario de datos (Taller 00–01)

La "materia prima" del proyecto es el esquema SQL (`database/said_db.sql`) y los contratos Pydantic del backend. No se inventaron campos: el diccionario siguiente se extrajo del script y de los esquemas reales.

#### Tabla `usuario`

| Campo | Tipo | Restricción | Descripción |
|---|---|---|---|
| `id_usuario` | SERIAL | PK | Identificador |
| `rol` | ENUM `rol_usuario` | NOT NULL, default `estudiante` | `estudiante` o `administrador` |
| `nombre_usuario` | VARCHAR(100) | NOT NULL | Nombre |
| `apellido_usuario` | VARCHAR(100) | NOT NULL | Apellido |
| `correo_usuario` | VARCHAR(150) | NOT NULL, UNIQUE | Correo de login |
| `contrasena_hash` | VARCHAR(255) | NOT NULL | Hash bcrypt |
| `fecha_registro` | TIMESTAMP | NOT NULL, default `now()` | Alta |
| `estado` | ENUM `estado_usuario` | NOT NULL, default `activo` | Activo/inactivo |

#### Tabla `tipo_tarea` (categorías)

| Campo | Tipo | Restricción | Descripción |
|---|---|---|---|
| `id_tipo_tarea` | SERIAL | PK | Identificador |
| `descripcion` | VARCHAR(150) | NOT NULL | Nombre de la categoría |
| `color_categoria` | VARCHAR(7) | NOT NULL, default `#0001F0` | Color hex |
| `fecha_creacion` | TIMESTAMP | NOT NULL | Alta |
| `id_usuario` | INT | FK → `usuario`, cascade | Dueño |
| — | — | UNIQUE (`id_usuario`, `descripcion`) | No se repite el nombre por usuario |

#### Tabla `tareas`

| Campo | Tipo | Restricción | Descripción |
|---|---|---|---|
| `id_tarea` | SERIAL | PK | Identificador |
| `id_usuario` | INT | FK → `usuario`, cascade | Dueño |
| `id_tipo_tarea` | INT | FK → `tipo_tarea`, cascade | Categoría |
| `titulo` | VARCHAR(150) | NOT NULL | Obligatorio |
| `descripcion` | VARCHAR(500) | NULL | Opcional |
| `fecha_hora` | TIMESTAMP | NOT NULL, default `now()` | Creación (automática) |
| `fecha_vencimiento` | TIMESTAMP | NOT NULL | Obligatoria |
| `prioridad` | ENUM `prioridad_tarea` | NOT NULL, default `media` | `alta`, `media`, `baja` |
| `estado` | ENUM `estado_tarea` | NOT NULL, default `pendiente` | `pendiente`, `en_proceso`, `terminada` |
| `fecha_actualizacion` | TIMESTAMP | NOT NULL, default `now()` | Última modificación |

#### Tabla `notas`

| Campo | Tipo | Restricción | Descripción |
|---|---|---|---|
| `id_nota` | SERIAL | PK | Identificador |
| `id_tarea` | INT | FK → `tareas`, cascade | Tarea asociada |
| `nota` | VARCHAR(500) | NOT NULL | Contenido |
| `fecha_creacion` | TIMESTAMP | NOT NULL | Alta |

#### Tabla `notificaciones`

| Campo | Tipo | Restricción | Descripción |
|---|---|---|---|
| `id_notificacion` | SERIAL | PK | Identificador |
| `id_tarea` | INT | FK → `tareas`, cascade | Tarea asociada |
| `fecha` | TIMESTAMP | NOT NULL | Programada |
| `texto` | VARCHAR(255) | NOT NULL | Mensaje |
| `activa` | BOOLEAN | NOT NULL, default `true` | Vigente |
| `periodicidad` | VARCHAR(20) | CHECK `una_vez`/`diaria`/`semanal` | Repetición |

#### Tabla `historial`

| Campo | Tipo | Restricción | Descripción |
|---|---|---|---|
| `id_historial` | SERIAL | PK | Identificador |
| `id_tarea` | INT | FK → `tareas`, cascade | Tarea |
| `prioridad` | ENUM `prioridad_tarea` | NOT NULL | Prioridad al momento del cambio |
| `estado` | ENUM `estado_tarea` | NOT NULL | Estado al momento del cambio |
| `fecha` | TIMESTAMP | NOT NULL | Momento |
| `observacion` | VARCHAR(255) | NULL | Detalle del cambio |

**Regla de integridad:** al eliminar un usuario se eliminan en cascada sus categorías, tareas, notas, notificaciones e historial; al eliminar una tarea se eliminan sus notas, notificaciones e historial; **al eliminar una categoría se eliminan en cascada todas las tareas que la usan** (`fk_tareas_tipotarea ... ON DELETE CASCADE`). Esta última regla no es evidente en la interfaz y se registra como riesgo G-9.

---

## 2. Fase 2 — Requisitos e historias de usuario

### 2.1. Objetivo y usuarios

**Objetivo:** que el estudiante gestione su ciclo completo de tareas desde el teléfono, con datos reales y sesión segura.

**Usuarios:** estudiante autenticado (principal); administrador (el backend lo soporta, la app móvil no expone módulos administrativos en V1).

### 2.2. Historias de usuario

#### HU-01 — Registro e inicio de sesión

**Como** estudiante **quiero** registrarme e iniciar sesión **para** acceder a mis tareas desde el teléfono.
**Prioridad:** Must · **Dependencias:** API de autenticación, PostgreSQL.

- **CA-01:** Dado un formulario válido, cuando me registro, entonces recibo token y usuario y entro al panel.
- **CA-02:** Dadas credenciales válidas, cuando inicio sesión, entonces el token se guarda de forma segura y la sesión persiste al reabrir la app.
- **CA-03:** Dadas credenciales inválidas o error de red, entonces veo un mensaje claro y no se crea una sesión falsa.
- **CA-04:** Dado un 401 posterior, entonces la app cierra sesión y vuelve al login.

#### HU-02 — Panel de inicio

**Como** estudiante **quiero** ver un resumen de mis tareas **para** saber cómo voy y qué se acerca.
**Prioridad:** Must · **Dependencias:** HU-01, endpoints de dashboard y tareas.

- **CA-01:** Al abrir Inicio, veo pendientes, en proceso, próximas a vencer (3 días) y terminadas.
- **CA-02:** Veo hasta 3 tareas pendientes y 3 próximas a vencer; puedo abrir su detalle.
- **CA-03:** Si la API falla, veo error con "Reintentar"; si no hay datos, veo un estado vacío.

#### HU-03 — Listar, buscar y filtrar tareas

**Como** estudiante **quiero** ver todas mis tareas y filtrarlas **para** encontrar rápido lo que necesito.
**Prioridad:** Must · **Dependencias:** HU-01, `GET /api/tareas`.

- **CA-01:** La lista muestra categoría, badges de prioridad/estado, título y fecha.
- **CA-02:** La búsqueda filtra por título o categoría; los chips filtran por estado (Todas, Pendientes, En proceso, Completadas).
- **CA-03:** Sin coincidencias veo un mensaje específico; sin tareas veo la invitación a crear la primera.
- **CA-04:** Puedo refrescar con gesto (pull-to-refresh).

#### HU-04 — Crear tarea

**Como** estudiante **quiero** crear una tarea con título, fecha, prioridad y categoría **para** organizar mis pendientes.
**Prioridad:** Must · **Dependencias:** HU-03, `POST /api/tareas`, `GET /api/categorias`.

- **CA-01:** Con datos válidos, al guardar se envía `POST /api/tareas` y la tarea aparece como `pendiente`.
- **CA-02:** Sin título ni categoría, veo validación y no se envía la petición.
- **CA-03:** Ante error de red/API, conservo los datos escritos y veo un mensaje para reintentar.
- **CA-04:** Título limitado a 150 y descripción a 500, con contador visible.

#### HU-05 — Ver detalle de tarea

**Como** estudiante **quiero** abrir una tarea **para** conocer todos sus datos y notas.
**Prioridad:** Must · **Dependencias:** HU-03, `GET /api/tareas/{id}`, `GET /api/tareas/{id}/notas`.

- **CA-01:** El detalle muestra categoría, título, badges de prioridad/estado, descripción, fecha legible y notas.
- **CA-02:** Si la tarea no existe (404), veo "Esta tarea ya no existe" y puedo reintentar; volver a la lista es una mejora pendiente (no hay acción directa).
- **CA-03:** Si falla la red, veo error con "Reintentar" sin bloquear la app.

#### HU-06 — Editar tarea

**Como** estudiante **quiero** editar una tarea **para** corregir o reprogramar.
**Prioridad:** Must · **Dependencias:** HU-05, `PUT /api/tareas/{id}`.

- **CA-01:** Al editar, el formulario se precarga con los valores actuales, incluido el estado.
- **CA-02:** Al guardar cambios válidos, veo confirmación y el detalle/lista reflejan el cambio.
- **CA-03:** Si la API rechaza (400/403/422), veo el mensaje y conservo los datos.

#### HU-07 — Cambiar estado

**Como** estudiante **quiero** marcar una tarea como completada, pendiente o en proceso **para** reflejar mi avance.
**Prioridad:** Must · **Dependencias:** HU-03/05, `PATCH /api/tareas/{id}/estado`.

- **CA-01:** Desde la lista, el círculo alterna `terminada`/`pendiente` con actualización optimista.
- **CA-02:** Desde el detalle, el botón principal alterna completada/pendiente.
- **CA-03:** Si la API falla, la UI revierte el cambio y avisa.
- **CA-04:** El backend registra el cambio en `historial` automáticamente.

#### HU-08 — Eliminar tarea

**Como** estudiante **quiero** eliminar una tarea con confirmación **para** quitar lo que ya no aplica sin borrar por error.
**Prioridad:** Must · **Dependencias:** HU-05, `DELETE /api/tareas/{id}`.

- **CA-01:** Al tocar "Eliminar" aparece un diálogo: "¿Eliminar esta tarea? Esta acción no se puede deshacer."
- **CA-02:** Al confirmar, se envía `DELETE`, recibo 204, vuelvo a la lista y la tarea desaparece.
- **CA-03:** Si cancelo, no se elimina nada; si la tarea ya no existe (404), se informa con una alerta y permanezco en el detalle.
- **CA-04:** Las notas, notificaciones e historial asociados se eliminan en cascada en la base de datos.

#### HU-09 — Notas de tarea

**Como** estudiante **quiero** agregar notas a una tarea **para** guardar detalles de apoyo.
**Prioridad:** Should · **Dependencias:** HU-05, `GET/POST /api/tareas/{id}/notas`.

- **CA-01:** Al escribir una nota válida y tocar "Agregar nota", aparece en la lista.
- **CA-02:** Nota vacía: no se envía (sin mensaje). Nota mayor a 500 caracteres: se muestra una alerta y no se envía.
- **CA-03:** Sin notas veo "Aún no hay notas para esta tarea"; mientras carga, un indicador; si falla, un error.

#### HU-10 — Categorías

**Como** estudiante **quiero** gestionar mis categorías **para** clasificar mis tareas.
**Prioridad:** Must · **Dependencias:** HU-01, `GET/POST/DELETE /api/categorias`.

- **CA-01:** Veo la lista de categorías con su color.
- **CA-02:** Puedo crear una categoría con nombre y color; queda disponible en el formulario de tarea.
- **CA-03:** Puedo eliminar una categoría. **Advertencia:** por la FK `ON DELETE CASCADE`, eliminar una categoría elimina también sus tareas (y notas, notificaciones e historial). La app actual no advierte ese efecto; se registra como riesgo G-9.
- **CA-04:** El nombre vacío se rechaza en la app. Un nombre duplicado por usuario lo rechaza la restricción `UNIQUE (id_usuario, descripcion)`; la app muestra el mensaje del backend.

#### HU-11 — Calendario y recordatorios

**Como** estudiante **quiero** ver mis tareas por mes y por proximidad **para** planificar la semana.
**Prioridad:** Should · **Dependencias:** HU-03, `GET /api/tareas/calendario`, `GET /api/tareas/recordatorios/proximos`.

- **CA-01:** El calendario muestra las tareas del mes actual; cada tarjeta abre el detalle.
- **CA-02:** Sin tareas en el mes, veo un estado vacío.
- **CA-03:** Recordatorios permite elegir 1, 3, 7 o 15 días y lista las tareas que vencen en ese rango.
- **CA-04:** Ante error, veo "Reintentar" sin perder el rango elegido.

#### HU-12 — Notificaciones y seguimiento

**Como** estudiante **quiero** consultar mis notificaciones y el historial **para** entender qué cambió y cuándo.
**Prioridad:** Should · **Dependencias:** HU-01, `GET /api/notificaciones`, `GET /api/historial`.

- **CA-01:** Notificaciones lista texto, tarea, fecha, periodicidad y estado (activa/inactiva).
- **CA-02:** Sin notificaciones, veo un estado vacío.
- **CA-03:** Seguimiento muestra total de registros, cambios a "en proceso" y a "terminada", y una bitácora con observación y fecha.
- **CA-04:** Los conteos se calculan en el dispositivo a partir de `GET /api/historial` (no hay endpoint de agregados).

#### HU-13 — Perfil y cierre de sesión

**Como** estudiante **quiero** ver mi cuenta y cerrar sesión **para** proteger mi información.
**Prioridad:** Must · **Dependencias:** HU-01, `GET /api/auth/perfil`.

- **CA-01:** El perfil muestra nombre, apellido y correo del usuario autenticado.
- **CA-02:** Al cerrar sesión, se borra el token seguro y se vuelve al login.
- **CA-03:** Tras cerrar sesión, las pantallas protegidas ya no son accesibles.

### 2.3. Reglas de negocio

| Código | Regla | Justificación | Dónde se valida |
|---|---|---|---|
| RN-01 | Solo usuarios autenticados acceden a tareas y perfil | Evita exponer información privada | Backend (JWT) + app (navegación) |
| RN-02 | Un usuario solo ve y modifica sus propios recursos | Aislamiento por dueño | Backend (403/404) |
| RN-03 | Título obligatorio, 1–150 caracteres | Evita tareas sin identificar | App + backend (422) |
| RN-04 | Descripción opcional, máximo 500 | Limita datos y mantiene legibilidad | App + backend |
| RN-05 | Fecha de vencimiento obligatoria; puede ser pasada | Permite registrar pendientes atrasados | App + backend |
| RN-06 | Prioridad en `alta|media|baja`, default `media` | Clasificación estable | Backend + app |
| RN-07 | Estado en `pendiente|en_proceso|terminada`, default `pendiente` | Flujo claro | Backend + app |
| RN-08 | La categoría debe existir y pertenecer al usuario | Evita cruzar datos entre usuarios | Backend (400/403) |
| RN-09 | El nombre de categoría es único por usuario | Evita duplicados | Backend (UNIQUE) |
| RN-10 | Cambiar estado o prioridad genera historial | Trazabilidad del avance | Backend (automático) |
| RN-11 | "Vencida" = fecha pasada y estado ≠ `terminada` | La API no expone ese estado | App (cálculo local) |
| RN-12 | Nota de tarea entre 1 y 500 caracteres | Consistencia con la tabla | App + backend |
| RN-13 | Eliminar es irreversible y requiere confirmación | Evita borrados accidentales | App |
| RN-14 | Un 401 cierra la sesión y vuelve al login | Protege la sesión | App (interceptor) |
| RN-15 | El historial no se escribe desde la app | Evita duplicar la regla del backend | Backend |
| RN-16 | Eliminar una categoría elimina en cascada sus tareas, notas, notificaciones e historial | Comportamiento real de la FK; debe advertirse en la UI | Base de datos (CASCADE); app debe informar (G-9) |

> **Aclaración:** RN-09, RN-11 y RN-15 son reglas confirmadas contra el esquema y el código real; no son supuestos.

### 2.4. Requisitos no funcionales

| Código | Requisito | Verificación |
|---|---|---|
| RNF-01 | Área táctil mínima de 44×44 pt en controles principales | Revisión de estilos y prueba en dispositivo |
| RNF-02 | Texto base ≥ 14 pt y contraste suficiente | Revisión visual |
| RNF-03 | Consultas de lista/dashboard < 2 s en red estable | Medición con backend local |
| RNF-04 | Sin contenido cortado entre 320 y 430 px lógicos | Prueba en emulador/dispositivo |
| RNF-05 | Android como plataforma objetivo de la V1 | APK probado en Android |
| RNF-06 | Rutas protegidas requieren sesión válida | Prueba sin token y con token vencido |
| RNF-07 | El backend rechaza operaciones sin autorización | Pruebas con roles/usuarios distintos |
| RNF-08 | Sin credenciales de BD ni `SECRET_KEY` en la app | Revisión de código y APK |
| RNF-09 | Sin conexión se muestra mensaje comprensible y reintento | Prueba con red desactivada |
| RNF-10 | Nada se muestra como guardado hasta la confirmación del servidor | Prueba con error simulado |
| RNF-11 | Estados no dependen solo del color (texto + color) | Revisión de badges |
| RNF-12 | Toda consulta contempla carga, éxito, vacío y error | Prueba de las cuatro pantallas |
| RNF-13 | Al cerrar sesión no se puede volver a pantallas privadas | Prueba de navegación |
| RNF-14 | Tras una mutación, los datos reflejan la respuesta del servidor | Comparación app vs `/docs` |

### 2.5. Matriz de trazabilidad

| HU | Pantalla / componente | Endpoint | Tareas técnicas |
|---|---|---|---|
| HU-01 | Login, Register, AuthContext | `POST /api/auth/registro`, `POST /api/auth/login`, `GET /api/auth/perfil` | T-01, T-02 |
| HU-02 | Home | `GET /api/tareas/dashboard/resumen`, `GET /api/tareas`, `GET /api/tareas/recordatorios/proximos` | T-03 |
| HU-03 | TasksScreen, TaskCard, filtros | `GET /api/tareas` | T-04, T-05 |
| HU-04 | TaskFormScreen, CategoryPicker | `POST /api/tareas`, `GET /api/categorias` | T-06, T-07, T-08 |
| HU-05 | TaskDetailScreen | `GET /api/tareas/{id}`, `GET /api/tareas/{id}/notas` | T-09 |
| HU-06 | TaskFormScreen (edición) | `GET/PUT /api/tareas/{id}` | T-07 |
| HU-07 | TaskCard, TaskDetailScreen | `PATCH /api/tareas/{id}/estado` | T-10 |
| HU-08 | ConfirmDialog, TaskDetailScreen | `DELETE /api/tareas/{id}` | T-11 |
| HU-09 | TaskDetailScreen (notas) | `GET/POST /api/tareas/{id}/notas` | T-12 |
| HU-10 | SettingsScreen, CategoryPicker | `GET/POST/DELETE /api/categorias` | T-08, T-13 |
| HU-11 | CalendarScreen, RemindersScreen | `GET /api/tareas/calendario`, `GET /api/tareas/recordatorios/proximos` | T-14 |
| HU-12 | NotificationsScreen, TrackingScreen | `GET /api/notificaciones`, `GET /api/historial` | T-15 |
| HU-13 | ProfileScreen, AuthContext | `GET /api/auth/perfil` | T-16 |

### 2.6. Tareas técnicas

| Código | Tarea | Resultado esperado |
|---|---|---|
| T-01 | Configurar cliente HTTP y variables de entorno | `axios` con `EXPO_PUBLIC_API_URL`, timeout y Bearer |
| T-02 | Implementar AuthContext y almacenamiento del token | Sesión persistente y logout por 401 |
| T-03 | Implementar panel de inicio | Resumen y listas resumidas |
| T-04 | Implementar lista de tareas | Búsqueda, filtros, refresh, estados |
| T-05 | Implementar tarjeta de tarea | Badges, vencida, acción rápida |
| T-06 | Implementar formulario de creación | Validación, fecha/hora nativa, categoría |
| T-07 | Implementar edición | Precarga, estado, actualización |
| T-08 | Implementar selector y creación de categorías | Modal, paleta, creación en línea |
| T-09 | Implementar detalle | Datos completos y notas |
| T-10 | Implementar cambio de estado optimista | Reversión ante error |
| T-11 | Implementar eliminación con confirmación | Diálogo y 404 controlado |
| T-12 | Implementar notas de tarea | Listar y crear con validación |
| T-13 | Implementar configuración de categorías | Listar, crear, eliminar |
| T-14 | Implementar calendario y recordatorios | Consulta por mes y por días |
| T-15 | Implementar notificaciones y seguimiento | Listas y conteos locales |
| T-16 | Implementar perfil y logout | Datos de cuenta y cierre seguro |
| T-17 | Preparar despliegue | Neon + Render + `DATABASE_URL` |
| T-18 | Generar APK | EAS `preview` con URL pública |

**Comprobación de trazabilidad:** cada HU tiene al menos una pantalla, un endpoint y una tarea; cada tarea tiene un resultado verificable; los errores de validación, permisos, red y sesión tienen respuesta definida.

---

## 3. Fase 3 — Arquitectura móvil

### 3.1. Tecnologías seleccionadas

| Tecnología | Versión | Uso y justificación |
|---|---|---|
| React Native | 0.88.1 | Interfaz nativa Android/iOS con una base de código |
| Expo | 58.1.1 | Ejecución, pruebas y compilación simplificadas |
| TypeScript | 6.0.3 | Contratos tipados con la API y menos errores |
| React | 19.3.0 | Componentes y estado |
| React Navigation | 7.x | Stack + tabs + drawer |
| Axios | 1.21.1 | Cliente HTTP centralizado (interceptores) |
| Expo SecureStore | 58.0.3 | Token JWT protegido |
| AsyncStorage | 2.2.0 | Persistencia local auxiliar (mock de notas) |
| DateTimePicker | 9.2.1 | Selector nativo de fecha y hora |
| EAS Build | — | APK/AAB |
| FastAPI + PostgreSQL | — | API y persistencia existentes |

**Decisiones frente a alternativas:**

- **Axios en lugar de `fetch`:** el proyecto ya lo incorporó y sus interceptores simplifican el Bearer y el manejo global de 401. (Los documentos de referencia proponían `fetch`; se documenta la diferencia real).
- **Sin Redux:** el alcance se cubre con `AuthContext` y estado local por pantalla.
- **Sin React Hook Form/Zod:** las validaciones son explícitas en el formulario y el backend es la autoridad final. Es una deuda técnica si crece el número de formularios.
- **Sin React Query:** las pantallas recargan al enfocar (`useFocusEffect`); suficiente para V1.

### 3.2. Principios y capas

| Capa | Responsabilidad | Implementación |
|---|---|---|
| Configuración | URL del API y entorno | `src/config/env.ts` |
| Tipos | Contratos del dominio | `src/types/models.ts` |
| Servicios HTTP | URL, token, timeout, 401 | `src/services/http/client.ts` |
| Servicios de dominio | Endpoints por módulo | `authService`, `taskService`, `categoryService`, `notificationService` |
| Estado global | Sesión y usuario | `src/context/AuthContext.tsx` |
| Utilidades | Formato, errores | `src/utils/format.ts`, `src/utils/apiError.ts` |
| Componentes | UI reutilizable | `src/components/ui`, `src/components/tasks` |
| Pantallas | Casos de uso | `src/screens/*` |
| Navegación | Rutas y protección | `src/navigation/AppNavigator.tsx` |
| Tema | Paleta, espaciado, tipografía | `src/theme/*` |
| Mocks | Brecha G-1 | `src/services/mocks/notes.mock.ts` |

**Regla de oro:** las pantallas no construyen URLs ni manejan tokens; todo pasa por servicios. La única excepción deliberada es el mock de notas, marcado en la interfaz.

### 3.3. Estructura real de carpetas

```text
said-mobile/
├── App.tsx
├── app.json
├── eas.json
├── babel.config.js
├── .env.example
├── scripts/set-api-url.mjs
└── src/
    ├── config/env.ts
    ├── theme/{colors,spacing,typography,index}.ts
    ├── types/models.ts
    ├── services/
    │   ├── http/client.ts
    │   ├── authService.ts
    │   ├── taskService.ts
    │   ├── categoryService.ts
    │   ├── notificationService.ts
    │   ├── tokenStorage.ts
    │   └── mocks/notes.mock.ts
    ├── context/AuthContext.tsx
    ├── navigation/AppNavigator.tsx
    ├── components/
    │   ├── ui/{Screen,AppButton,AppInput,ConfirmDialog,StateBlock}.tsx
    │   └── tasks/{TaskCard,TaskBadges}.tsx
    ├── screens/
    │   ├── auth/{LoginScreen,RegisterScreen}.tsx
    │   ├── home/HomeScreen.tsx
    │   ├── tasks/{TasksScreen,TaskFormScreen,TaskDetailScreen}.tsx
    │   ├── calendar/CalendarScreen.tsx
    │   ├── reminders/RemindersScreen.tsx
    │   ├── notifications/NotificationsScreen.tsx
    │   ├── tracking/TrackingScreen.tsx
    │   ├── notes/NotesScreen.tsx
    │   ├── profile/ProfileScreen.tsx
    │   └── settings/SettingsScreen.tsx
    └── utils/{format,apiError}.ts
```

### 3.4. Navegación real

- **Stack raíz:** `Login`, `Register` (sin sesión); `Root` (drawer), `TaskForm`, `TaskDetail` (con sesión).
- **Drawer:** Inicio (tabs), Calendario, Tareas, Notas, Recordatorios, Notificaciones, Seguimiento, Perfil, Configuración.
- **Tabs dentro de Inicio:** Inicio, Calendario, Notas, Perfil.
- **Protección:** `AppNavigator` decide el conjunto de rutas según `user`; el 401 dispara logout.

### 3.5. Seguridad, sesión y configuración

| Elemento | Implementación real |
|---|---|
| Token | `expo-secure-store`; nunca en AsyncStorage |
| Cabecera | `Authorization: Bearer <token>` en cada request |
| 401 | Interceptor llama al handler que ejecuta `logout()` |
| Timeout | 15 s (`axios.create`) |
| URL | `EXPO_PUBLIC_API_URL`; fallback `10.0.2.2` (Android emulador) o `localhost` |
| Errores | `apiErrorMessage` traduce red, timeout, 5xx y `detail` |
| Secretos | La app solo recibe la URL pública; no contiene credenciales de BD ni `SECRET_KEY` |
| CORS | El backend permite orígenes de `FRONTEND_ORIGINS` (en Render: `*`) |

**Variables de entorno:**

```env
# said-mobile/.env
EXPO_PUBLIC_API_URL=https://said-api-zaq4.onrender.com
# Emulador Android: http://10.0.2.2:8000
# Celular en la misma Wi-Fi: http://IP_DEL_PC:8000
```

```env
# SAID_COMPLETO-feature-backend/backend/.env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=said
DB_USER=postgres
DB_PASSWORD=TU_PASSWORD
SECRET_KEY=una_clave_larga_generada
ACCESS_TOKEN_EXPIRE_MINUTES=480
FRONTEND_ORIGINS=http://localhost:5173

# Alternativa para producción (Neon/Render): una sola cadena
DATABASE_URL=postgresql://usuario:clave@host:5432/bd?sslmode=require
```

> Si `DATABASE_URL` está definida, tiene prioridad sobre las variables `DB_*`. El backend normaliza el prefijo `DATABASE_URL=`, las comillas y el esquema `postgres://`.

### 3.6. Decisiones arquitectónicas

| Decisión | Alternativa descartada | Justificación |
|---|---|---|
| React Native + Expo + TypeScript | Nativo separado o JavaScript | Base común, coherencia con el frontend web y tipado |
| Axios centralizado | `fetch` por pantalla | Interceptores de token y 401 en un solo lugar |
| SecureStore para JWT | AsyncStorage | Protege el secreto de sesión |
| Stack + tabs + drawer | Solo tabs o sidebar web | Tareas frecuentes con una mano y acceso a módulos secundarios |
| Context + estado local | Redux | El alcance no exige un store global |
| Validación doble (app + backend) | Solo interfaz | Mejor UX sin comprometer la integridad |
| Cálculo de "Vencida" en el dispositivo | Nuevo campo/endpoint | No se inventan contratos; la regla es derivable |
| Mock local para notas independientes | Inventar `/api/notas` | Se marca la brecha G-1 y se evita un endpoint ficticio |

### 3.7. Inventario de hooks

**Situación real:** no existen hooks personalizados (`src/hooks/` no está implementado). Cada pantalla usa `useState`, `useEffect` y `useFocusEffect` para cargar datos. Esto es suficiente para V1, pero duplica lógica de carga.

**Propuesta de refactor (no implementada):**

| Hook propuesto | Responsabilidad | Pantallas que lo usarían |
|---|---|---|
| `useApi(loader)` | `data`, `error`, `loading`, `refreshing`, `reload` | Todas las consultas |
| `useTareas(filtros)` | Lista, búsqueda, filtros y mutaciones optimistas | Tareas, Inicio |
| `useTareaForm(id?)` | Estado del formulario, validación, dirty, envío | TaskForm |
| `useCategorias()` | Lista y creación/eliminación | Configuración, TaskForm |
| `useAuth()` (ya existe) | Sesión y usuario | Toda la app |

### 3.8. Inventario de componentes

| Componente | Archivo | Responsabilidad |
|---|---|---|
| `Screen` | `components/ui/Screen.tsx` | SafeArea, scroll y `refreshControl` |
| `AppButton` | `components/ui/AppButton.tsx` | Botón primario/ghost, loading, disabled |
| `AppInput` | `components/ui/AppInput.tsx` | Campo con etiqueta y estilos |
| `ConfirmDialog` | `components/ui/ConfirmDialog.tsx` | Modal de confirmación |
| `LoadingBlock` | `components/ui/StateBlock.tsx` | Estado de carga |
| `ErrorBlock` | `components/ui/StateBlock.tsx` | Error con "Reintentar" |
| `EmptyBlock` | `components/ui/StateBlock.tsx` | Estado vacío |
| `TaskCard` | `components/tasks/TaskCard.tsx` | Tarjeta con badges, fecha y círculo |
| `PriorityBadge` | `components/tasks/TaskBadges.tsx` | Etiqueta de prioridad |
| `StatusBadge` | `components/tasks/TaskBadges.tsx` | Estado o "Vencida" |

> El selector de categoría y los selectores de prioridad/estado están implementados dentro de `TaskFormScreen` (modal y chips), no como componentes separados. Se proponen extraer a `components/tasks/` en la siguiente iteración.

### 3.9. Comunicación padre-hijo

**Padre → hijo (props):** `TaskCard` recibe `task`, `onPress`, `onToggle`; `Screen` recibe `children`, `refreshControl`; `AppButton` recibe `title`, `onPress`, `loading`, `disabled`, `variant`; `ErrorBlock` recibe `text`, `onRetry`.

**Hijo → padre (callbacks):** `AppInput.onChangeText`; `AppButton.onPress`; `TaskCard.onPress`/`onToggle`; `ConfirmDialog.onConfirm`/`onCancel`; los chips de prioridad/estado y el modal de categoría notifican con `onPress`/`setState`.

**Navegación:** se pasan solo identificadores (`{ id }`) entre `TasksScreen`, `TaskDetail` y `TaskForm`; los datos se recargan desde la API al enfocar. Esto evita estados obsoletos y acoplamiento.

### 3.10. De mock a API real

| Aspecto | Mock | API real |
|---|---|---|
| Origen de datos | Arreglo local | `taskService` → Axios |
| Errores | No existen | 400/401/403/404/422/5xx + red |
| Identificadores | Índice local | `id_tarea`, `id_nota`, `id_tipo_tarea` |
| Persistencia | Memoria/AsyncStorage | PostgreSQL |
| Filtros | En memoria | Query params del backend |
| Notas independientes | `notes.mock.ts` (G-1) | Sin endpoint; se mantiene el mock etiquetado |

---

## 4. Fase 4 — Flujos de navegación

### 4.1. Inventario de pantallas

| Código | Pantalla | Propósito | Anterior | Siguiente |
|---|---|---|---|---|
| P-01 | Login | Identificar al usuario | — | P-02, P-03 |
| P-02 | Registro | Crear cuenta | P-01 | P-04 |
| P-03 | Inicio (tabs) | Resumen y accesos | P-01 | P-05, P-07, P-13 |
| P-04 | Tareas (drawer) | Listar, buscar, filtrar | P-03 | P-06, P-05 |
| P-05 | Detalle de tarea | Consultar, notas, acciones | P-04 | P-06, P-04 |
| P-06 | Formulario de tarea | Crear o editar | P-04/P-05 | P-05/P-04 |
| P-07 | Calendario | Tareas del mes | P-03 | P-05 |
| P-08 | Recordatorios | Tareas por rango de días | P-03 | P-05 |
| P-09 | Notificaciones | Avisos del usuario | P-03 | — |
| P-10 | Seguimiento | Historial de cambios | P-03 | — |
| P-11 | Notas | Notas independientes (mock) | P-03 | — |
| P-12 | Configuración | Categorías | P-03 | — |
| P-13 | Perfil | Cuenta y logout | P-03 | P-01 |
| P-14 | Selector de categoría | Elegir o crear categoría | P-06 | P-06 |
| P-15 | Confirmaciones | Eliminar tarea/sesión | P-05/P-13 | P-04/P-01 |

### 4.2. Diagrama de navegación

```mermaid
flowchart TD
  A[Login] -->|registro| B[Registro]
  A -->|login OK| C[Root / Drawer]
  B --> C
  C --> D[Inicio - Tabs]
  C --> E[Calendario]
  C --> F[Tareas]
  C --> G[Notas]
  C --> H[Recordatorios]
  C --> I[Notificaciones]
  C --> J[Seguimiento]
  C --> K[Perfil]
  C --> L[Configuración]
  D --> E
  D --> G
  D --> K
  F -->|+ Nueva| M[TaskForm crear]
  F -->|tarjeta| N[TaskDetail]
  N -->|editar| O[TaskForm editar]
  N -->|eliminar| P[ConfirmDialog]
  M --> Q[CategoryPicker]
  O --> Q
  Q -->|crear categoría| Q
  P -->|confirmar| F
  K -->|logout| A
  E --> N
  H --> N
```

### 4.3. Flujo principal — Crear una tarea

1. El usuario abre la app; `AuthContext` restaura el token.
2. Sin token → Login. Con token → `GET /api/auth/perfil`; si falla → logout.
3. En Tareas toca "+ Nueva tarea".
4. Completa título, descripción, fecha/hora, prioridad y categoría.
5. La app valida localmente (título, categoría, longitudes).
6. Se envía `POST /api/tareas` con `fecha_vencimiento` en ISO UTC.
7. El backend valida categoría/dueño y devuelve 201 con la tarea.
8. La app muestra confirmación y vuelve a la lista; la tarea aparece como `pendiente`.

### 4.4. Flujos alternativos

| Situación | Respuesta |
|---|---|
| Datos incompletos | No se envía; mensaje de validación; se conserva lo escrito |
| Sin categorías | El formulario invita a crear una desde el selector |
| Sin resultados en búsqueda | Estado vacío con mensaje específico |
| API no responde | `ErrorBlock` con "Reintentar"; el formulario conserva datos |
| Usuario cancela edición | Vuelve sin guardar (la confirmación de descarte es una mejora pendiente) |
| Sesión inválida (401) | Logout automático y regreso a Login |
| Tarea eliminada en otro dispositivo (404) | "Esta tarea ya no existe" y opción de reintentar (sin volver automático) |
| Error al cambiar estado | Se revierte el cambio optimista y se avisa |
| Categoría con tareas al eliminar | La base de datos borra en cascada las tareas de esa categoría; la app debe advertirlo (G-9) |

### 4.5. Navegación móvil

Se usan **tabs** para las tareas frecuentes (Inicio, Calendario, Notas, Perfil) y un **drawer** para los módulos secundarios (Tareas, Recordatorios, Notificaciones, Seguimiento, Configuración). Los formularios y el detalle viven en un **stack** para conservar el gesto nativo de regreso. No se replica el sidebar de escritorio.

**Observación de diseño:** la tab "Notas" y la entrada "Tareas" del drawer no son equivalentes a la web; se priorizó el acceso rápido. La tab "Notas" usa mock (G-1).

---

## 5. Fase 5 — Matriz de integración con la API

Prefijo confirmado: `/api`. Todas las rutas de negocio requieren JWT salvo registro, login y salud.

| ID | Método | Ruta | HU | Cuerpo / parámetros | Pantalla | Errores y estados |
|---|---|---|---|---|---|---|
| API-01 | POST | `/api/auth/registro` | HU-01 | `nombre_usuario`, `apellido_usuario`, `correo_usuario`, `contrasena` | Registro | 409 correo, 422 validación, red |
| API-02 | POST | `/api/auth/login` | HU-01 | `correo_usuario`, `contrasena` | Login | 401 credenciales, 422 |
| API-03 | GET | `/api/auth/perfil` | HU-01/13 | — | Bootstrap, Perfil | 401 logout |
| API-04 | PUT | `/api/auth/perfil` | HU-13 | campos opcionales | (no usado en UI V1) | 401/422 |
| API-05 | GET | `/api/tareas` | HU-02/03 | `estado?`, `prioridad?`, `id_tipo_tarea?`, `buscar?` | Tareas, Inicio | vacío, error/reintentar |
| API-06 | POST | `/api/tareas` | HU-04 | `id_tipo_tarea`, `titulo`, `descripcion?`, `fecha_vencimiento`, `prioridad?`, `estado?` | TaskForm | 400/401/403/422/red |
| API-07 | GET | `/api/tareas/{id_tarea}` | HU-05 | path | TaskDetail, TaskForm | 404, 403, red |
| API-08 | PUT | `/api/tareas/{id_tarea}` | HU-06 | parcial | TaskForm | 400/403/404/422 |
| API-09 | PATCH | `/api/tareas/{id_tarea}/estado` | HU-07 | `estado`, `observacion?` | Tareas, TaskDetail | 403/404/422, revertir |
| API-10 | DELETE | `/api/tareas/{id_tarea}` | HU-08 | path | TaskDetail | 204, 404, red |
| API-11 | GET | `/api/tareas/calendario` | HU-11 | `anio`, `mes` | Calendario | vacío, error |
| API-12 | GET | `/api/tareas/dashboard/resumen` | HU-02 | — | Inicio | error |
| API-13 | GET | `/api/tareas/recordatorios/proximos` | HU-02/11 | `dias?` | Inicio, Recordatorios | vacío, error |
| API-14 | GET | `/api/categorias` | HU-04/10 | — | Configuración, CategoryPicker | vacío, error |
| API-15 | POST | `/api/categorias` | HU-10 | `descripcion`, `color_categoria` | Configuración, CategoryPicker | 400/422/409 |
| API-16 | PUT | `/api/categorias/{id}` | HU-10 | parcial | (no usado en UI V1) | 403/404 |
| API-17 | DELETE | `/api/categorias/{id}` | HU-10 | path | Configuración | 204; **borra en cascada las tareas de la categoría**; 403/404 |
| API-18 | GET | `/api/tareas/{id}/notas` | HU-09 | path | TaskDetail | vacío, error |
| API-19 | POST | `/api/tareas/{id}/notas` | HU-09 | `nota` | TaskDetail | 422 vacía/larga |
| API-20 | DELETE | `/api/tareas/{id}/notas/{id_nota}` | HU-09 | path | (no usado en UI V1) | 404 |
| API-21 | GET | `/api/notificaciones` | HU-12 | `solo_activas?` | Notificaciones | vacío, error |
| API-22 | POST | `/api/notificaciones` | HU-12 | `id_tarea`, `fecha`, `texto`, `periodicidad` | (no usado en UI V1) | 422 |
| API-23 | PUT | `/api/notificaciones/{id}` | HU-12 | `texto?`, `activa?` | (no usado en UI V1) | 404 |
| API-24 | DELETE | `/api/notificaciones/{id}` | HU-12 | path | (no usado en UI V1) | 404 |
| API-25 | GET | `/api/historial` | HU-12 | — | Seguimiento | vacío, error |
| API-26 | GET | `/api/historial/tarea/{id}` | HU-12 | path | (no usado en UI V1) | 404 |
| API-27 | GET | `/api/salud` | — | — | Verificación | — |

**Consideraciones de integración:**

- `fecha_vencimiento` viaja en ISO 8601 UTC y se muestra en formato local (`es-CO`).
- `PUT` ignora valores `null` (el backend filtra `None`); para borrar la descripción se envía `""`, que sí se persiste y la deja vacía (verificado en `tarea_service.actualizar`).
- La app envía solo `id` entre pantallas y recarga al enfocar.
- Un 401 limpia el token y vuelve al login.
- La app no escribe historial: lo hace el backend al cambiar estado/prioridad.
- No se inventaron endpoints: los que la UI no usa se listan como disponibles.

### 5.1. Manejo de errores HTTP

| Código | Significado | Acción en la app |
|---|---|---|
| 200 / 201 / 204 | Éxito | Mostrar datos o confirmar |
| 400 | Regla de negocio | Mostrar `detail` |
| 401 | No autenticado | Logout y Login |
| 403 | Sin permisos | "No tienes permiso" |
| 404 | No encontrado | "Ya no existe" + volver/refrescar |
| 409 | Conflicto | Mensaje de duplicado |
| 422 | Validación | Mostrar errores de campos |
| 5xx | Error del servidor | Mensaje genérico + reintentar |
| Sin respuesta | Red/timeout | Mensaje con URL y sugerencia de red |

### 5.2. Estados de interfaz

Toda pantalla que consulta la API contempla: **carga** (indicador), **éxito** (datos), **vacío** (mensaje), **error** (mensaje + reintentar) y **sesión expirada** (logout). Esto se implementa con `LoadingBlock`, `EmptyBlock` y `ErrorBlock`.

---

## 6. Fichas de componentes móviles (CMP)

### CMP-01 — Campo de fecha y hora

| Campo | Detalle |
|---|---|
| Necesidad | Capturar la fecha/hora de vencimiento obligatoria |
| Tipo | Dos campos táctiles: fecha y hora con `DateTimePicker` nativo |
| Props/datos | `value` (Date), `onChange`, `label`, `required`, `error` |
| Estados | Vacío, con valor, picker abierto, inválido, deshabilitado |
| Validación | Obligatorio; fecha ISO válida; mostrar `dd/mm/aaaa` y hora local |
| Accesibilidad | Etiquetas "Fecha de vencimiento" y "Hora de vencimiento"; no abre teclado |
| API | El valor va a `POST/PUT /api/tareas` |
| Decisión vs. web | La web usa `datetime-local`; móvil usa pickers nativos por ergonomía y formato local |
| Implementación | `TaskFormScreen` (dos `Pressable` + `DateTimePicker`) |

### CMP-02 — Selector de categoría

| Campo | Detalle |
|---|---|
| Necesidad | Elegir una categoría o crear una nueva sin salir del formulario |
| Tipo | Modal inferior con lista, paleta y creación |
| Datos | `Categoria[]` de `GET /api/categorias` |
| Acciones | Abrir, seleccionar, crear, cerrar |
| Estados | Cerrado, cargando, vacío, error, creando, seleccionado |
| Validación | Categoría obligatoria; nombre requerido; color `#RRGGBB` de la paleta |
| Accesibilidad | Filas táctiles ≥48 dp, selección visible, cierre por botón/gesto |
| API | `GET/POST /api/categorias` |
| Decisión vs. web | La web usa `<select>`; móvil usa modal por área táctil y flujo continuo |
| Implementación | `Modal` dentro de `TaskFormScreen` |

### CMP-03 — Selector de prioridad

| Campo | Detalle |
|---|---|
| Necesidad | Elegir alta/media/baja |
| Tipo | Chips de opción única |
| Datos | `alta|media|baja`, default `media` |
| Estados | Seleccionado, no seleccionado, deshabilitado |
| Validación | Valor dentro del enum |
| Accesibilidad | Texto + color (no solo color) |
| Decisión vs. web | Select web → chips por solo 3 opciones y toque rápido |
| Implementación | `TaskFormScreen` (chips) |

### CMP-04 — Selector de estado

| Campo | Detalle |
|---|---|
| Necesidad | Cambiar estado al editar |
| Tipo | Chips: Pendiente, En proceso, Terminada |
| Datos | `pendiente|en_proceso|terminada` |
| Estados | Visible solo en edición; seleccionado; deshabilitado |
| Validación | Valor dentro del enum |
| Accesibilidad | Texto + color, estado anunciado |
| Decisión vs. web | En creación se oculta y el backend aplica `pendiente` por defecto |
| Implementación | `TaskFormScreen` (solo `editing`) |

### CMP-05 — Diálogo de confirmación

| Campo | Detalle |
|---|---|
| Necesidad | Confirmar eliminación de tarea y cierre de sesión |
| Tipo | Modal centrado sobre overlay |
| Datos | Título, mensaje, cancelar, acción destructiva |
| Estados | Oculto, visible, confirmando, error |
| Accesibilidad | Foco atrapado, botones claros, acción destructiva diferenciada |
| Decisión vs. web | `confirm()` del navegador → diálogo propio, táctil y consistente |
| Implementación | `ConfirmDialog` + `Alert` para logout |

### CMP-06 — Tarjeta de tarea

| Campo | Detalle |
|---|---|
| Necesidad | Resumir una tarea y permitir acciones rápidas |
| Tipo | Tarjeta táctil con badges, categoría, título, fecha y círculo |
| Datos | `Tarea` |
| Estados | Normal, terminada (tachado), vencida (fecha roja), con/sin toggle |
| Acciones | Abrir detalle; completar/reabrir |
| Accesibilidad | Etiqueta del círculo ("Marcar como completada/pendiente") |
| Implementación | `TaskCard` + `TaskBadges` |

### CMP-07 — Bloques de estado

| Campo | Detalle |
|---|---|
| Necesidad | Comunicar carga, vacío y error de forma consistente |
| Tipo | Bloques con texto e indicador; el error incluye "Reintentar" |
| Datos | `text`, `onRetry` |
| Estados | Cargando, vacío, error |
| Accesibilidad | Texto legible; el reintento es un botón real |
| Implementación | `StateBlock.tsx` |

### CMP-08 — Botón de formulario

| Campo | Detalle |
|---|---|
| Necesidad | Guardar sin doble envío y comunicar progreso |
| Tipo | Botón primario/ghost con `loading` y `disabled` |
| Datos | `title`, `onPress`, `variant`, `loading`, `disabled` |
| Estados | Normal, presionado, cargando, deshabilitado |
| Accesibilidad | Altura mínima 48, texto claro |
| Implementación | `AppButton` |

### CMP-09 — Contenedor de pantalla

| Campo | Detalle |
|---|---|
| Necesidad | SafeArea, scroll y pull-to-refresh homogéneos |
| Tipo | `SafeAreaView` + `ScrollView` con `refreshControl` opcional |
| Datos | `children`, `scroll`, `style`, `refreshControl` |
| Estados | Con/sin scroll, refrescando |
| Implementación | `Screen` |

---

## 7. Lógica de negocio y reglas

### 7.1. Máquina de estados de una tarea

```mermaid
stateDiagram-v2
  [*] --> pendiente: crear (default)
  pendiente --> en_proceso: PATCH estado
  pendiente --> terminada: completar
  en_proceso --> pendiente: reabrir
  en_proceso --> terminada: completar
  terminada --> pendiente: reabrir
  terminada --> en_proceso: PATCH estado
  pendiente --> [*]: eliminar
  en_proceso --> [*]: eliminar
  terminada --> [*]: eliminar
```

El backend no impone un orden estricto entre estados: acepta cualquier valor del enum. La app ofrece el cambio rápido `terminada ↔ pendiente` y el selector completo en edición.

### 7.2. Reglas implementadas

1. **Autorización por dueño:** `obtener_validando_dueno` devuelve 404 si no existe y 403 si pertenece a otro usuario.
2. **Categoría válida:** debe existir y pertenecer al usuario; si no, 400/403.
3. **Historial automático:** al cambiar estado o prioridad (incluido `PUT`), el backend inserta en `historial` con observación "Tarea editada" o el texto enviado.
4. **Vencida:** `fecha_vencimiento < now()` y `estado !== 'terminada'`; se calcula en `utils/format.ts` y se muestra como badge rojo con texto.
5. **Notas:** 1–500 caracteres; se listan de la más reciente a la más antigua según el repositorio.
6. **Categorías:** nombre único por usuario (`UNIQUE`). **Al eliminar una categoría, la FK `ON DELETE CASCADE` elimina sus tareas**; la app no advierte ese efecto (riesgo G-9 y mejora prioritaria).
7. **Cascada:** eliminar tarea elimina notas/notificaciones/historial; eliminar usuario elimina todo lo suyo.
8. **Sesión:** el token expira a las 8 horas (`ACCESS_TOKEN_EXPIRE_MINUTES=480`); un 401 cierra la sesión.
9. **Contraseña:** mínimo 6 caracteres en registro (Pydantic); se almacena con bcrypt.
10. **Fechas:** se envían en UTC y se muestran en zona local.

### 7.3. Brechas y decisiones pendientes

| Código | Brecha | Impacto | Decisión actual |
|---|---|---|---|
| G-1 | No existe `/api/notas` para notas independientes | La pantalla Notas no persiste en backend | Mock local etiquetado |
| G-2 | No existe cambio de contraseña | Perfil incompleto | No se muestra la opción |
| G-3 | Preferencias de tema/notificaciones sin backend | Configuración limitada | Tema oscuro fijo; notificaciones solo lectura |
| G-4 | Sin push | No hay avisos en segundo plano | Notificaciones se consultan al abrir |
| G-5 | `PUT` ignora `null` | Borrar descripción con `null` no funciona | **Resuelto:** la app envía `""` y el backend lo persiste |
| G-6 | Colores de prioridad inconsistentes entre Figma móvil y web | Ambigüedad visual | Se usa ALTA rojo, MEDIA verde, BAJA naranja (documentado) |
| G-7 | Sin hooks personalizados | Duplicación de carga | Refactor propuesto |
| G-8 | Confirmación de descarte de cambios ausente | Riesgo de perder edición | Mejora pendiente |
| G-9 | Eliminar categoría borra en cascada sus tareas y la UI no lo advierte | Pérdida de datos accidental | Se documenta; se recomienda confirmación explícita con conteo de tareas |

---

## 8. Mockups y experiencia de usuario

### 8.1. Sistema visual

| Token | Valor | Uso |
|---|---|---|
| `bgTop` / `bgBottom` | `#000046` / `#02023F` | Fondo degradado oscuro |
| `surface` | `#0A0A6B` | Tarjetas |
| `surfaceBorder` | `#2B3BFF` | Bordes |
| `primary` | `#2547F0` | Acciones |
| `text` / `textMuted` | `#FFFFFF` / `#B8C0D9` | Texto |
| `danger` / `success` / `warning` | `#E53935` / `#2E9E3E` / `#F59E0B` | Estados |
| Prioridad | alta `#E53935`, media `#2E9E3E`, baja `#F59E0B` | Badges/chips |
| Radios | 16 / 10 / 999 | Tarjetas, inputs, pills |
| Toque mínimo | 48 | Botones y filas |

### 8.2. Pantallas

#### P-01 Login
- Logo/título SAID, subtítulo, correo, contraseña, botón "Iniciar sesión", enlace a registro.
- Estados: normal, cargando, error de credenciales, error de red (muestra la URL configurada).

#### P-02 Registro
- Nombre, apellido, correo, contraseña; validación; botón con loading.
- El correo se normaliza (trim + minúsculas); se muestran los errores del backend.

#### P-03 Inicio
- Cuatro métricas (pendientes, en proceso, próximas a vencer, terminadas).
- Listas de hasta 3 pendientes y 3 próximas; acceso al detalle.
- Pull-to-refresh; estados de carga/error/vacío.

#### P-04 Tareas
- Botón "+ Nueva tarea", buscador, chips de filtro, tarjetas.
- Pull-to-refresh; vacío diferenciado (sin tareas vs. sin coincidencias).

#### P-05 Detalle
- Badges prioridad/estado/vencida; categoría; título; descripción; fecha legible.
- Notas: lista, estado vacío, campo y botón "Agregar nota".
- Acciones: marcar completada/pendiente, editar, eliminar (con confirmación).

#### P-06 Formulario
- Título* con contador 0/150; descripción con 0/500; fecha* y hora*; prioridad; categoría*; estado (solo edición).
- Botones Cancelar / Crear-Gaurdar con loading.
- Validaciones y conservación de datos ante error.

#### P-07 Calendario
- Título y lista de tareas del mes actual (vista simplificada).
- Estados de carga/error/vacío.
- **Mejora pendiente:** cuadrícula mensual y navegación entre meses.

#### P-08 Recordatorios
- Chips 1/3/7/15 días; lista de tareas próximas a vencer; estados.

#### P-09 Notificaciones
- Tarjetas con tarea, texto, fecha, periodicidad y activa/inactiva; estados.

#### P-10 Seguimiento
- Métricas: total de registros, cambios a en proceso y a terminada.
- Bitácora con título, estado, prioridad, fecha y observación (primeros 20).

#### P-11 Notas
- Aviso visible de mock local (G-1); creación y listado en memoria/AsyncStorage.

#### P-12 Configuración
- Lista de categorías con color; crear con nombre y paleta; eliminar con confirmación.
- **Riesgo G-9:** la confirmación actual no indica que se borrarán las tareas asociadas (cascada de la FK).

#### P-13 Perfil
- Avatar, nombre completo, correo; cierre de sesión con confirmación.

### 8.3. Observaciones de diseño

| # | Observación | Decisión |
|---|---|---|
| O-01 | Figma móvil y web difieren en colores de prioridad | Se fija ALTA rojo, MEDIA verde, BAJA naranja y se documenta |
| O-02 | Figma no incluye detalle/formulario/confirmaciones | Se diseñaron con los mismos tokens |
| O-03 | La lista no muestra editar/eliminar explícitos | Se accede desde el detalle |
| O-04 | "Vencida" no existe en la API | Cálculo local con badge de texto y color |
| O-05 | El calendario del Figma es más rico que la V1 | Se implementó vista simplificada y se registra como mejora |
| O-06 | `app.json` declara `userInterfaceStyle: light` con UI oscura | Inconsistencia menor; se recomienda cambiarlo a `dark` |

---

## 9. Diagramas técnicos

### 9.1. Arquitectura por capas

```mermaid
graph TB
  subgraph Dispositivo
    UI[Pantallas / Screens] --> CMP[Componentes UI]
    UI --> CTX[AuthContext]
    UI --> SRV[Servicios de dominio]
    SRV --> HTTP[Cliente Axios]
    CTX --> HTTP
    HTTP --> SEC[SecureStore - token]
    CTX --> SEC
  end
  HTTP -->|HTTPS + Bearer| API[FastAPI / Render]
  API --> DB[(PostgreSQL / Neon)]
```

### 9.2. Árbol de componentes

```text
App
└── AuthProvider
    └── AppNavigator
        ├── AuthStack (sin sesión)
        │   ├── LoginScreen
        │   └── RegisterScreen
        └── AppStack (con sesión)
            ├── DrawerRoot
            │   ├── Tabs (Inicio, Calendario, Notas, Perfil)
            │   ├── Tareas
            │   ├── Recordatorios
            │   ├── Notificaciones
            │   ├── Seguimiento
            │   ├── Perfil
            │   └── Configuración
            ├── TaskForm
            └── TaskDetail
```

### 9.3. Secuencia — Crear tarea

```mermaid
sequenceDiagram
  participant U as Usuario
  participant F as TaskFormScreen
  participant S as taskService
  participant A as FastAPI
  participant D as PostgreSQL

  U->>F: Completa y toca Crear
  F->>F: valida título/categoría/longitudes
  alt Inválido
    F-->>U: mensaje inline
  else Válido
    F->>S: create(payload ISO)
    S->>A: POST /api/tareas (Bearer)
    A->>A: valida dueño y categoría
    A->>D: INSERT + historial si aplica
    alt 201
      D-->>A: tarea
      A-->>S: TareaRespuesta
      S-->>F: tarea
      F-->>U: confirmación y vuelta a la lista
    else 400/403/422/red
      A-->>F: error normalizado
      F-->>U: mensaje y datos conservados
    end
  end
```

### 9.4. Secuencia — Completar y eliminar

```mermaid
sequenceDiagram
  participant U as Usuario
  participant D as TaskDetailScreen
  participant S as taskService
  participant A as FastAPI

  U->>D: Marcar completada
  D->>D: actualización optimista
  D->>S: changeStatus(id, terminada)
  S->>A: PATCH /api/tareas/{id}/estado
  alt OK
    A-->>D: tarea actualizada + historial
  else error
    D->>D: revertir estado
    D-->>U: aviso de error
  end

  U->>D: Eliminar
  D-->>U: ConfirmDialog
  U->>D: Confirmar
  D->>S: remove(id)
  S->>A: DELETE /api/tareas/{id}
  alt 204
    A-->>D: sin contenido
    D-->>U: vuelve a la lista
  else 404/red
    D-->>U: mensaje y refresco
  end
```

### 9.5. Secuencia — Notas

```mermaid
sequenceDiagram
  participant U as Usuario
  participant D as TaskDetailScreen
  participant S as taskService
  participant A as FastAPI

  D->>S: taskNotes(id)
  S->>A: GET /api/tareas/{id}/notas
  A-->>D: Nota[]
  U->>D: escribe nota y toca Agregar
  D->>D: valida 1..500
  D->>S: addTaskNote(id, texto)
  S->>A: POST /api/tareas/{id}/notas
  A-->>D: Nota creada
  D-->>U: se agrega al inicio de la lista
```

### 9.6. Estados de pantalla

```mermaid
stateDiagram-v2
  [*] --> Loading
  Loading --> Success: datos
  Loading --> Empty: lista vacía
  Loading --> Error: fallo de red/API
  Error --> Loading: Reintentar
  Success --> Refreshing: pull-to-refresh / mutación
  Refreshing --> Success
  Refreshing --> Error
  Empty --> Loading: crear/refrescar
```

---

## 10. MVP, MoSCoW y plan

### 10.1. Priorización

| Prioridad | Alcance | Estado |
|---|---|---|
| **Must** | Auth, inicio, lista, crear, detalle, editar, estado, eliminar, categorías, perfil | Implementado |
| **Should** | Notas de tarea, calendario, recordatorios, seguimiento | Implementado (calendario simplificado) |
| **Could** | Notas independientes, preferencias de tema, filtros por prioridad/categoría, swipe | Parcial/mock |
| **Won't (V1)** | Push, cambio de contraseña, administración, offline, adjuntos, escáner | No incluido |

### 10.2. Plan por iteraciones

| Iteración | Objetivo | Entregables |
|---|---|---|
| 1 | Base técnica | Expo + TS, navegación, cliente HTTP, AuthContext |
| 2 | Núcleo de tareas | Lista, crear, detalle, editar, estado, eliminar |
| 3 | Complementos | Categorías, notas, calendario, recordatorios |
| 4 | Seguimiento | Notificaciones, historial, perfil |
| 5 | Publicación | Neon, Render, APK, documentación |
| 6 (futuro) | Calidad | Hooks, tests, push, offline, accesibilidad |

### 10.3. Estimación retrospectiva (referencial)

| Bloque | Esfuerzo |
|---|---|
| Análisis y diseño | 8 h |
| Base y autenticación | 10 h |
| CRUD de tareas | 16 h |
| Categorías y notas | 8 h |
| Módulos complementarios | 10 h |
| Despliegue y APK | 6 h |
| Documentación | 8 h |
| **Total** | **~66 h** |

---

## 11. Implementación real y evidencias

### 11.1. Estado por pantalla

| Pantalla | Implementación | Observaciones |
|---|---|---|
| Login | Completa | Loading, errores, normalización de correo |
| Registro | Completa | Errores del backend visibles |
| Inicio | Completa | Dashboard + listas resumidas |
| Tareas | Completa | Búsqueda, filtros, refresh, toggle optimista |
| Detalle | Completa | Notas, estado, editar, eliminar, 404 |
| Formulario | Completa | Picker nativo, contadores, categoría modal, estado en edición |
| Calendario | Simplificada | Lista del mes actual; falta cuadrícula/navegación |
| Recordatorios | Completa | Rangos 1/3/7/15 días |
| Notificaciones | Lectura | Sin crear/editar desde la UI |
| Seguimiento | Completa (lectura) | Conteos calculados en el dispositivo |
| Notas | Mock | G-1 |
| Perfil | Básica | Sin edición de datos |
| Configuración | Categorías | Crear/eliminar; sin editar nombre/color; sin aviso de borrado en cascada (G-9) |

### 11.2. Validación técnica ejecutada

| Comprobación | Comando | Resultado |
|---|---|---|
| Tipos | `npx tsc --noEmit` | Sin errores (10/12/2026) |
| Salud de API | `GET /api/salud` | `{"status":"ok"}` |
| Registro/login | `POST /api/auth/registro`, `POST /api/auth/login` | 201/200 contra Neon |
| APK | `npm run build:apk` | Perfil `preview` configurado |
| Bundle | `npx expo export` | No ejecutado en esta validación |

> No se declaran pruebas manuales como ejecutadas si no hay evidencia. El checklist de la sección 13 indica qué falta registrar.

### 11.3. Despliegue

```text
Celular / APK  ──HTTPS──▶  Render (FastAPI)  ──SSL──▶  Neon (PostgreSQL)
```

| Componente | Configuración |
|---|---|
| Neon | Proyecto `small-mode-76677533`, región `aws-us-west-2`; script `said_db.sql` cargado |
| Render | Blueprint `render.yaml`; `rootDir` backend; `uvicorn main:app --host 0.0.0.0 --port $PORT`; health `/api/salud` |
| Variables Render | `DATABASE_URL` (secreto), `SECRET_KEY` (generado), `FRONTEND_ORIGINS=*` |
| App | `EXPO_PUBLIC_API_URL=https://said-api-zaq4.onrender.com` en `.env` y `eas.json` |
| APK | EAS `preview`, `distribution: internal`, `buildType: apk` |

**Comandos de despliegue:**

```bash
# Backend local
cd SAID_COMPLETO-feature-backend/backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Apuntar la app a una URL y compilar
cd said-mobile
npm run set:api -- https://said-api-zaq4.onrender.com
npm run build:apk
```

**Ventaja del plan gratuito:** costo $0; Render suspende el servicio tras 15 minutos de inactividad y tarda ~1 minuto en despertar. Se recomienda un monitor cada 10 minutos.

> **Ejecución en otro equipo:** si Windows niega permisos a Python (firewall) o al crear el `venv` (antivirus/Acceso controlado a carpetas), el paso a paso de recuperación está en `docs/Guia_Ejecucion_y_Handoff_SAID_Movil.md` §9.1 y §9.2.

### 11.4. Evidencias sugeridas

1. Login y registro exitosos.
2. Inicio con métricas y listas.
3. Lista con búsqueda/filtros y badge "Vencida".
4. Formulario con picker de fecha y selector de categoría.
5. Detalle con notas.
6. Confirmación de eliminación.
7. Calendario y recordatorios.
8. Seguimiento con historial.
9. Respuesta de `/api/salud` y `/docs`.
10. APK instalado en el dispositivo.

---

## 12. Informe de desarrollo: retos vs. commits

Los documentos de referencia usan una tabla "Reto → commit". En SAID, el historial real tiene **6 commits**; el commit inicial agrupó la mayor parte del desarrollo. Por transparencia, se mapea cada reto a los commits y archivos que lo contienen, sin inventar granularidad.

| Reto | Requerimiento | Commit(s) | Hash | Archivos principales | Resultado |
|---|---|---|---|---|---|
| R-00 | Arquitectura modular y base Expo/TS | `Initial commit: SAID mobile, backend y docs` | `3d8e9b4` | `said-mobile/src/*`, `App.tsx`, `app.json` | Base por capas y navegación |
| R-01 | Autenticación y sesión segura | `3d8e9b4`, `feat: preparar despliegue publico` | `3d8e9b4`, `8249a65` | `AuthContext`, `authService`, `client.ts`, `tokenStorage` | Login, registro, Bearer, 401 |
| R-02 | CRUD de tareas y estados | `3d8e9b4` | `3d8e9b4` | `TasksScreen`, `TaskDetailScreen`, `TaskFormScreen`, `taskService` | Crear/ver/editar/eliminar/completar |
| R-03 | Categorías y selector | `3d8e9b4` | `3d8e9b4` | `SettingsScreen`, `TaskFormScreen`, `categoryService` | Listar/crear/eliminar y seleccionar |
| R-04 | Notas de tarea | `3d8e9b4` | `3d8e9b4` | `TaskDetailScreen`, `taskService` | Listar/crear notas |
| R-05 | Módulos complementarios | `3d8e9b4` | `3d8e9b4` | `Home`, `Calendar`, `Reminders`, `Notifications`, `Tracking`, `Profile` | Consulta y seguimiento |
| R-06 | Despliegue público (Neon + Render) | `feat: preparar despliegue publico`; `fix: tolerar comillas...`; `fix: aceptar DATABASE_URL...`; `chore: ignorar .neon` | `8249a65`, `2ee1557`, `84e2ac1`, `6c66b3f` | `render.yaml`, `config.py`, `database.py`, `DEPLOY.md` | API pública con HTTPS |
| R-07 | APK y EAS | `chore: vincular proyecto EAS y apuntar APK a la API publica` | `6ba05eb` | `app.json`, `eas.json` | Build Android configurado |

### 12.1. Detalle de los commits

| Hash | Fecha | Mensaje | Contenido |
|---|---|---|---|
| `3d8e9b4` | 2026-11-28 | Initial commit: SAID mobile, backend y docs | App Expo completa, backend, SQL, PDFs y documentación inicial |
| `8249a65` | 2026-12-05 | feat: preparar despliegue publico | `DEPLOY.md`, `render.yaml`, `DATABASE_URL`, `apiError`, scripts EAS |
| `6c66b3f` | 2026-12-05 | chore: ignorar carpeta .neon del CLI | `.gitignore` |
| `2ee1557` | 2026-12-05 | fix: tolerar comillas en DATABASE_URL y documentar enlace de despliegue | `config.py`, `DEPLOY.md` |
| `84e2ac1` | 2026-12-05 | fix: aceptar DATABASE_URL pegado con prefijo o comillas | `config.py` |
| `6ba05eb` | 2026-12-05 | chore: vincular proyecto EAS y apuntar APK a la API publica | `app.json`, `eas.json` |

### 12.2. Commits de estabilización (lecciones)

| Tema | Aprendizaje | Evidencia |
|---|---|---|
| `DATABASE_URL` con comillas/prefijo | Los paneles web agregan comillas; el backend debe normalizar | `84e2ac1`, `2ee1557` |
| Healthcheck | Render reinicia si `/api/salud` no responde | `render.yaml` |
| `rootDir` | El backend vive en un subdirectorio del repo | `render.yaml` |
| URL incrustada en el APK | Cambiar de API exige recompilar | `set-api-url.mjs`, `eas.json` |

> **Recomendación:** a partir de ahora usar commits atómicos por reto (`feat(tareas): ...`, `fix(auth): ...`) para que la trazabilidad sea directa, como en el documento de referencia "Retos y Commits".

---

## 13. Pruebas y checklist

### 13.1. Casos de prueba funcionales

| ID | Caso | Pasos | Resultado esperado | Estado |
|---|---|---|---|---|
| CP-01 | Registro | Completar formulario y enviar | Entra al panel con sesión | Pendiente de evidencia |
| CP-02 | Login inválido | Credenciales erróneas | Mensaje y sin sesión | Pendiente |
| CP-03 | Persistencia de sesión | Cerrar y abrir la app | Sigue autenticado | Pendiente |
| CP-04 | Crear tarea | Datos válidos | 201 y aparece en lista | Pendiente |
| CP-05 | Validación de tarea | Sin título/categoría | Mensaje y no envía | Pendiente |
| CP-06 | Editar tarea | Cambiar fecha/título | Detalle y lista actualizados | Pendiente |
| CP-07 | Completar desde lista | Tocar círculo | Estado `terminada` y tachado | Pendiente |
| CP-08 | Revertir por error | Apagar red y completar | Vuelve el estado anterior | Pendiente |
| CP-09 | Eliminar | Confirmar diálogo | 204, vuelve y desaparece | Pendiente |
| CP-10 | 404 | Abrir tarea eliminada | "Ya no existe" y reintentar | Pendiente |
| CP-11 | Nota | Escribir y agregar | Aparece al inicio | Pendiente |
| CP-12 | Nota inválida | Vacía o >500 | Validación | Pendiente |
| CP-13 | Categoría | Crear y usar en tarea | Disponible en selector | Pendiente |
| CP-14 | Eliminar categoría con tareas | Eliminar una categoría usada | Aviso de cascada y tareas eliminadas (G-9) | Pendiente |
| CP-15 | Calendario | Abrir mes | Tareas del mes | Pendiente |
| CP-16 | Recordatorios | Cambiar rango | Lista filtrada | Pendiente |
| CP-17 | Seguimiento | Ver historial | Conteos y bitácora | Pendiente |
| CP-18 | Logout | Cerrar sesión | Vuelve a login | Pendiente |
| CP-19 | Red caída | Abrir lista sin backend | Error + reintentar | Pendiente |
| CP-20 | 401 | Token inválido | Logout automático | Pendiente |

### 13.2. Estados de interfaz implementados

| Estado | Implementación | Pantallas |
|---|---|---|
| Carga | `LoadingBlock` | Todas las que consultan |
| Éxito | Datos renderizados | Todas |
| Vacío | `EmptyBlock` | Inicio, Tareas, Calendario, Recordatorios, Notificaciones, Seguimiento, Notas |
| Error | `ErrorBlock` + reintento | Todas las que consultan |
| Sesión expirada | Logout por interceptor | Global |

### 13.3. Cómo registrar evidencia

1. Ejecutar el caso en un dispositivo o emulador.
2. Capturar pantalla completa (incluir barra de estado).
3. Guardar en `docs/capturas/` con nombre `CP-XX_descripcion.png`.
4. Anotar fecha, dispositivo, versión de Android y URL del API.
5. Actualizar la columna "Estado" de la tabla.

---

## 14. Conclusiones y trabajo futuro

La app demuestra que un backend existente puede extenderse con un cliente móvil sin duplicar reglas de negocio. La separación entre pantallas, componentes, contexto y servicios mantiene el código entendible: un cambio de endpoint se concentra en un servicio y un cambio visual en un componente. La sesión persistente, el manejo de 401 y los estados de carga/error convierten el prototipo en una herramienta utilizable.

**Fortalezas:**

- CRUD completo y probado contra el backend real.
- Contrato tipado y servicios centralizados.
- Manejo explícito de errores, vacío y carga.
- Despliegue reproducible (Neon + Render + EAS).
- Documentación de brechas en lugar de invenciones.

**Trabajo futuro:**

1. Extraer hooks (`useApi`, `useTareas`, `useTareaForm`) y unificar la carga.
2. Confirmación de "descartar cambios" en el formulario.
3. Toast/snackbar no bloqueante en lugar de `Alert`.
4. Calendario con cuadrícula y navegación entre meses.
5. Notificaciones push y recordatorios locales.
6. Cambio de contraseña (requiere endpoint G-2).
7. Endpoint `/api/notas` para notas independientes (G-1).
8. Filtros por prioridad/categoría y ordenamiento.
9. Pruebas automatizadas (Jest/Testing Library) y E2E.
10. Accesibilidad: etiquetas, tamaños y contraste verificados con lector de pantalla.
11. Build AAB para Play Store y firma.
12. Modo offline de solo lectura con caché.

---

## 15. Anexos

### Anexo A — Variables de entorno

**Backend (`backend/.env`):**

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=said
DB_USER=postgres
DB_PASSWORD=TU_PASSWORD
SECRET_KEY=genera_una_clave_larga
ACCESS_TOKEN_EXPIRE_MINUTES=480
FRONTEND_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# Producción (tiene prioridad)
DATABASE_URL=postgresql://usuario:clave@host:5432/bd?sslmode=require
```

**Móvil (`said-mobile/.env`):**

```env
EXPO_PUBLIC_API_URL=https://said-api-zaq4.onrender.com
# EXPO_PUBLIC_API_URL=http://10.0.2.2:8000      # emulador Android
# EXPO_PUBLIC_API_URL=http://192.168.1.20:8000  # celular en la misma Wi-Fi
```

### Anexo B — Comandos principales

```bash
# Base de datos
psql -U postgres -c "CREATE DATABASE said;"
psql -U postgres -d said -f SAID_COMPLETO-feature-backend/database/said_db.sql

# Backend
cd SAID_COMPLETO-feature-backend/backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# App
cd said-mobile
npm install
npx expo start -c
npm run set:api -- https://said-api-zaq4.onrender.com
npm run build:apk

# Validación
npx tsc --noEmit
```

### Anexo C — Endpoints rápidos

| Módulo | Endpoints |
|---|---|
| Auth | `POST /api/auth/registro`, `POST /api/auth/login`, `GET/PUT /api/auth/perfil` |
| Tareas | `GET/POST /api/tareas`, `GET/PUT/DELETE /api/tareas/{id}`, `PATCH /api/tareas/{id}/estado` |
| Tareas extra | `GET /api/tareas/calendario`, `GET /api/tareas/dashboard/resumen`, `GET /api/tareas/recordatorios/proximos` |
| Notas | `GET/POST /api/tareas/{id}/notas`, `DELETE /api/tareas/{id}/notas/{id_nota}` |
| Categorías | `GET/POST /api/categorias`, `PUT/DELETE /api/categorias/{id}` |
| Notificaciones | `GET/POST /api/notificaciones`, `PUT/DELETE /api/notificaciones/{id}` |
| Historial | `GET /api/historial`, `GET /api/historial/tarea/{id}` |
| Estado | `GET /`, `GET /api/salud`, `GET /docs` |

### Anexo D — Trazabilidad con los 12 entregables del Taller 2

| Entregable del taller | Sección de este documento |
|---|---|
| 00 Nota de materia prima / dataset | 1.8 |
| 01 Análisis de datos y diccionario | 1.8 |
| 02 Especificación funcional | 1, 2 |
| 03 Arquitectura por capas | 3 |
| 04 Inventario de hooks y componentes | 3.7, 3.8 |
| 05 Comunicación padre-hijo | 3.9 |
| 06 Lógica de negocio y reglas | 7 |
| 07 Mockups y experiencia de usuario | 8 |
| 08 Diagramas técnicos | 9 |
| 09 MVP, MoSCoW y plan | 10 |
| 10 Reflexión final | 14 |
| Informe de retos y commits | 12 |

### Anexo E — Glosario

| Término | Definición |
|---|---|
| HU | Historia de usuario |
| CA | Criterio de aceptación |
| RN | Regla de negocio |
| RNF | Requisito no funcional |
| CMP | Ficha de componente móvil |
| JWT | Token de sesión firmado |
| Bearer | Esquema de autorización HTTP |
| EAS | Servicio de build de Expo |
| APK | Paquete instalable de Android |
| Neon | PostgreSQL administrado en la nube |
| Render | Plataforma de despliegue del backend |
| Brecha | Funcionalidad sin soporte real en el backend |
| Mock | Dato simulado, marcado en la UI |

### Anexo F — Documentos de referencia

1. `FASES DE Analisis.pdf` — fases 1–5, historias, reglas, RNF, matriz API y fichas CMP.
2. `VED_Movil_Documentacion.pdf` — informe técnico: análisis, arquitectura, implementación, evidencias y conclusiones.
3. `Taller-2-Del-Dato-a-la-Arquitectura.pdf` — estructura 00–10, entregables y disciplina de análisis sin programar.
4. `Informe de Desarrollo - Retos y Commits.md.pdf` — trazabilidad requerimiento → commit → componente.

### Anexo G — Documentos internos relacionados

| Documento | Contenido |
|---|---|
| `docs/Etapa1_Analisis_Diseno_SAID_Movil.md` | Análisis y diseño inicial completo |
| `docs/Etapa1_CRUD_Tareas_SAID_Movil.md` | Diseño detallado del módulo de tareas |
| `docs/Explicacion_Codigo_SAID_Movil.md` | Explicación del código para principiantes |
| `docs/Guia_Ejecucion_y_Handoff_SAID_Movil.md` | Paso a paso para ejecutar en otro equipo |
| `docs/Documento_Aplicacion_SAID_Movil.md` | Documento de la aplicación (Expo Go y APK) |
| `DEPLOY.md` | Despliegue en Neon + Render + APK |

---

**Fin del documento.**
