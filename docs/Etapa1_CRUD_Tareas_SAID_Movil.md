# Etapa 1 — Módulo CRUD de Tareas (SAID Móvil)

> **Estado:** Etapa 1 (análisis y diseño). **No se escribe código** hasta autorización explícita: `Aprobado, implementa el CRUD de tareas`.
> **Fuentes:** Prompt CRUD tareas + descripción visual Figma + Prompt Maestro + backend real inspeccionado en `SAID_COMPLETO-feature-backend/backend` (routers/schemas). La imagen Figma no es legible por el modelo; se usa la descripción textual como fuente visual.

## 0. Alcance y confirmación

| Ítem | Decisión |
|---|---|
| Módulo | CRUD de tareas del estudiante en app móvil React Native + Expo |
| Operaciones | C crear, R listar, R detalle, U editar, U estado, D eliminar + notas de tarea |
| Figma | Lista de tareas existe; Detalle, Formulario, ConfirmDialog, CategoryPickerSheet, notas, estados derivados **no están en Figma** → diseñar con mismos tokens |
| Backend | Reutilizar API existente. No inventar endpoints. Brechas marcadas |
| Estado | **Vencida** calculada en dispositivo (`fecha_vencimiento < now && estado != terminada`) |

## 1. Historias de usuario y criterios de aceptación

Formato: HU-xx, Yo como / Quiero / Para, CA verificables.

| ID | Historia | Criterios de aceptación | MoSCoW |
|---|---|---|---|
| **HU-T01** | **Yo como** estudiante **quiero** crear una tarea con título, fecha de vencimiento, prioridad y categoría **para** organizar mis pendientes. | **CA-01 (normal):** Dado el formulario con título, fecha, categoría válidos y prioridad seleccionada, cuando toco “Crear tarea”, entonces se envía `POST /api/tareas`, veo toast “Tarea creada correctamente.” y la tarea aparece en la lista con estado `pendiente`. **CA-02 (validación):** Dado título vacío o sin fecha/categoría, cuando intento guardar, entonces veo “El título y la fecha de vencimiento son obligatorios.” / “Selecciona o crea una categoría.” y no se envía la petición. **CA-03 (error/red):** Dada una falla de red o API caída, cuando guardo, entonces veo mensaje con “Reintentar” y **conservo los datos escritos**. |
| **HU-T02** | **Yo como** estudiante **quiero** ver la lista y el detalle de una tarea **para** conocer qué debo hacer y cuándo. | **CA-01:** Dada una lista de tareas, cuando abro Tareas, entonces veo tarjetas con categoría, título, prioridad, estado/fecha y puedo buscar/filtrar por estado. **CA-02:** Dado que toco una tarjeta, cuando se abre el detalle, entonces veo categoría, título, badges prioridad/estado, descripción, fecha de vencimiento y notas. **CA-03:** Dada una tarea inexistente (404) o error de red, entonces veo mensaje claro y acción “Volver/Reintentar” sin crash. |
| **HU-T03** | **Yo como** estudiante **quiero** editar una tarea existente **para** corregir o reprogramar. | **CA-01:** Dado el detalle de una tarea, cuando toco editar, entonces el formulario se abre precargado con sus valores, incluyendo Estado. **CA-02:** Dado que cambio datos válidos y guardo, entonces se envía `PUT /api/tareas/{id}`, veo “Tarea actualizada correctamente.” y el detalle/lista reflejan el cambio. **CA-03:** Dado que edito y toco atrás/cancelar con cambios sin guardar, entonces veo “¿Descartar los cambios?” con Cancelar/Descartar. |
| **HU-T04** | **Yo como** estudiante **quiero** marcar una tarea como completada, pendiente o en proceso **para** reflejar mi avance. | **CA-01:** Dado una tarea pendiente, cuando toco el círculo en la lista o “Marcar completada” en detalle, entonces se envía `PATCH /api/tareas/{id}/estado` con `terminada` y la UI se actualiza. **CA-02:** Dada una tarea terminada, cuando toco el control, entonces pasa a `pendiente` (o estado elegido en detalle) y la UI se actualiza. **CA-03:** Dada falla de red, entonces la actualización optimista se revierte y veo mensaje de error con opción de reintentar. |
| **HU-T05** | **Yo como** estudiante **quiero** eliminar una tarea con confirmación **para** quitar lo que ya no aplica sin borrar por error. | **CA-01:** Dado el detalle, cuando toco “Eliminar”, entonces aparece ConfirmDialog “¿Eliminar esta tarea? Esta acción no se puede deshacer.” **CA-02:** Dado que confirmo, entonces se envía `DELETE /api/tareas/{id}`, recibo 204, vuelvo a lista, veo “Tarea eliminada.” y la tarea no aparece. **CA-03:** Dado que cancelo o la tarea ya no existe (404), entonces no se elimina nada/cancelo o veo “Esta tarea ya no existe.” y vuelvo a lista refrescada. |
| **HU-T06** | **Yo como** estudiante **quiero** agregar notas a una tarea **para** guardar detalles de apoyo. | **CA-01:** Dado el detalle con campo nota, cuando escribo una nota válida y toco “Agregar”, entonces se envía `POST /api/tareas/{id}/notas` y la nota aparece en la lista. **CA-02:** Dada nota vacía o >500, cuando intento agregar, entonces veo validación y no se envía. **CA-03:** Dada tarea sin notas / error de carga, entonces veo “Aún no hay notas para esta tarea.” / “Cargando notas...” / error con reintentar. |
| **HU-T07** | **Yo como** estudiante **quiero** crear una categoría desde el formulario de tarea **para** no salir del flujo. | **CA-01:** Dado el CategoryPickerSheet, cuando toco “+ Crear nueva categoría”, ingreso nombre y color y creo, entonces se envía `POST /api/categorias` y la categoría queda seleccionada. **CA-02:** Dado nombre vacío, cuando intento crear, entonces veo “Escribe el nombre de la nueva categoría.” **CA-03:** Dada falla/red, entonces veo error y no pierdo el formulario de tarea. |

## 2. Reglas de negocio y validaciones

| Código | Regla | Tipo | Dónde se valida | Comportamiento UI |
|---|---|---|---|---|
| RN-T01 | Título obligatorio, 1–150 caracteres | Negocio/validación | App + backend (422) | Error inline; contador `x/150` |
| RN-T02 | Descripción opcional, máx. 500 | Validación | App + backend | Contador `x/500`; enviar `""` para borrar (verificar) |
| RN-T03 | Fecha vencimiento obligatoria; pasada permitida | Negocio | App + backend | Picker obligatorio; si pasada y no terminada => badge Vencida |
| RN-T04 | Prioridad `alta|media|baja`, default `media` | Negocio | Backend/defaults + App | Chips; crear inicia en Media |
| RN-T05 | Estado `pendiente|en_proceso|terminada`, default `pendiente` | Negocio | Backend | Crear oculta Estado; editar lo muestra |
| RN-T06 | Categoría obligatoria, existe y pertenece al usuario | Negocio/seguridad | Backend (400/403) | Mensaje claro y reabrir selector |
| RN-T07 | Usuario solo accede a sus tareas | Seguridad | Backend (403/404) | 404/403: mensaje y volver/refrescar |
| RN-T08 | Cambio estado/prioridad genera historial automático | Negocio backend | Backend | App no escribe historial |
| RN-T09 | Vencida = fecha pasada y no terminada | Cálculo UI | Dispositivo | Badge “Vencida” rojo, texto+color |
| RN-T10 | Nota 1–500 caracteres | Validación | App + backend | Bloquear vacío/largo |
| RN-T11 | Eliminar irreversible con confirmación | UX/seguridad | App | ConfirmDialog antes de DELETE |

**Decisiones visuales (no reglas):** chips para prioridad/estado, bottom sheet categoría, pantalla stack para detalle/form, toast inferior, actualización optimista.

## 3. Matriz de trazabilidad

| HU | Pantalla / componente | Endpoint / fuente | Tareas backlog | Prueba |
|---|---|---|---|---|
| HU-T01 | `TareaForm` (crear), `CategoryPickerSheet`, `DateTimeField`, `PrioritySelector` | `POST /api/tareas`, `GET/POST /api/categorias` | T-CR01,02,04,05,06,10 | CA-01..03 |
| HU-T02 | `Tareas` lista, `TareaDetalle`, `TaskCard`, estados | `GET /api/tareas`, `GET /api/tareas/{id}`, `GET /api/tareas/{id}/notas` | T-CR03,07,08,11 | CA-01..03 |
| HU-T03 | `TareaForm` (editar), `StatusSelector` | `GET /api/tareas/{id}`, `PUT /api/tareas/{id}` | T-CR04,05,09 | CA-01..03 |
| HU-T04 | `TaskCard` círculo, `TareaDetalle` botón estado | `PATCH /api/tareas/{id}/estado` | T-CR07,12 | CA-01..03 |
| HU-T05 | `TareaDetalle`, `ConfirmDialog` | `DELETE /api/tareas/{id}` | T-CR08,13 | CA-01..03 |
| HU-T06 | `TareaDetalle` notas, `NoteInput`, `NoteItem` | `GET/POST /api/tareas/{id}/notas` | T-CR08,14 | CA-01..03 |
| HU-T07 | `CategoryPickerSheet` crear categoría | `POST /api/categorias`, `GET /api/categorias` | T-CR06,10 | CA-01..03 |

## 4. Contrato API del módulo (verificado contra backend)

| Código | Método | Ruta | Request | Response | Errores UI |
|---|---|---|---|---|---|
| API-05 | GET | `/api/tareas` | `estado? prioridad? id_tipo_tarea? buscar?` | `Tarea[]` | vacío, error/reintentar |
| API-06 | POST | `/api/tareas` | `{id_tipo_tarea,titulo,descripcion?,fecha_vencimiento,prioridad?,estado?}` | `Tarea` 201 | 400/422/401/red |
| API-07 | GET | `/api/tareas/{id_tarea}` | path id | `Tarea` | 404 volver, 401 login |
| API-08 | PUT | `/api/tareas/{id_tarea}` | parcial: cualquier campo creación | `Tarea` | 400/403/404/422 |
| API-09 | PATCH | `/api/tareas/{id_tarea}/estado` | `{estado, observacion?}` | `Tarea` | revertir optimista |
| API-10 | DELETE | `/api/tareas/{id_tarea}` | path id | 204 | 404 tratar como ya eliminada |
| API-14 | GET | `/api/categorias` | — | `Categoria[]` | vacío crear, error |
| API-15 | POST | `/api/categorias` | `{descripcion,color_categoria}` | `Categoria` 201 | validación nombre/color |
| API-24a | GET | `/api/tareas/{id}/notas` | path id | `Nota[]` | vacío, cargando, error |
| API-24b | POST | `/api/tareas/{id}/notas` | `{nota}` | `Nota` 201 | 422 nota vacía/larga |

**Detalle de integración:**
- `fecha_vencimiento` se envía ISO 8601 UTC; se muestra en local `es-CO`.
- PUT ignora `null`; para borrar descripción probar enviar `""`. Si backend no lo limpia, registrar brecha técnica.
- 401 => limpiar sesión y navegar Login.
- Pasar solo `idTarea` entre pantallas; recargar desde API/estado compartido.

## 5. Fichas de componentes (CMP-xx)

### CMP-T01 — DateTimeField
| Campo | Detalle |
|---|---|
| Necesidad | Capturar fecha y hora de vencimiento obligatoria |
| Tipo | Dos campos táctiles: selector fecha nativo + selector hora nativo |
| Props/datos | `valueISO`, `onChangeISO`, `label`, `required`, `error` |
| Acción | Toca fecha/hora → picker nativo → confirma → actualiza ISO |
| Estados | vacío, con valor, abierto, inválido, deshabilitado/cargando |
| Validación | obligatorio; ISO válido; mostrar `dd/mm/aaaa` y hora local |
| Accesibilidad | labels “Fecha de vencimiento”, “Hora de vencimiento”; no abre teclado |
| API | valor va a `POST/PUT /api/tareas` |
| Decisión vs web | Web usa `datetime-local`; móvil usa pickers nativos separados por ergonomía y formato local |

### CMP-T02 — CategoryPickerSheet
| Campo | Detalle |
|---|---|
| Necesidad | Seleccionar categoría existente o crear nueva sin salir del formulario |
| Tipo | Bottom sheet con lista + sección crear |
| Datos | `Categoria[]` de `GET /api/categorias` |
| Acción | Abrir, seleccionar, crear nueva con nombre+color, confirmar |
| Estados | cerrado, cargando, vacío, error/reintentar, creando, seleccionado |
| Validación | categoría obligatoria; nombre nueva categoría requerido; color `#RRGGBB` |
| Accesibilidad | foco al abrir, opciones táctiles >=48dp, cerrar por botón/gesto, check visible |
| API | `GET/POST /api/categorias` |
| Decisión vs web | Web usa `<select>` con opción crear; móvil usa bottom sheet por área táctil y flujo continuo |

### CMP-T03 — PrioritySelector
| Campo | Detalle |
|---|---|
| Necesidad | Elegir prioridad alta/media/baja |
| Tipo | Chips segmentados, opción única |
| Datos | enum `alta|media|baja`, default `media` |
| Estados | seleccionado, no seleccionado, deshabilitado |
| Validación | valor en enum |
| Accesibilidad | rol radio/grupo, texto+color |
| Decisión vs web | Select web → chips por solo 3 opciones y toque rápido |

### CMP-T04 — StatusSelector
| Campo | Detalle |
|---|---|
| Necesidad | Cambiar estado en formulario de edición |
| Tipo | Chips segmentados: Pendiente, En proceso, Terminada |
| Datos | enum `pendiente|en_proceso|terminada` |
| Estados | visible solo en editar, seleccionado, deshabilitado |
| Validación | valor en enum |
| Accesibilidad | texto+color, estado anunciado |
| Decisión vs web | Select web → chips; en crear se oculta y se envía `pendiente` por defecto |

### CMP-T05 — ConfirmDialog
| Campo | Detalle |
|---|---|
| Necesidad | Confirmar eliminar o descartar cambios |
| Tipo | Modal centrado sobre overlay |
| Datos | título, mensaje, cancelar, acción destructiva |
| Estados | oculto, visible, confirmando, error |
| Accesibilidad | foco atrapado, botones claros, acción destructiva diferenciada |
| Decisión vs web | `confirm()` navegador → diálogo propio táctil y consistente con Figma |

## 6. Descripción de mockups derivados

### 6.1 TareaDetalle (derivada, no Figma)
- **Header:** atrás, “Detalle de tarea”, ícono editar.
- **Card principal:** CategoryChip (color), título grande, fila badges `PriorityBadge + StatusBadge` (agregar “Vencida” si aplica).
- **Card descripción:** label “Descripción”; texto o “Sin descripción.”
- **Card fecha:** “Fecha de vencimiento” + icono calendario + fecha legible local.
- **Card notas:** título “Notas”; lista `NoteItem`; estados “Cargando notas...”, “Aún no hay notas para esta tarea.”; abajo `NoteInput` + botón “Agregar”.
- **Footer acciones:** botón peligro “Eliminar”; botón primario “Marcar completada / Marcar pendiente”.
- **Estados:** loading skeleton, error reintentar, 404 “Esta tarea ya no existe.” + volver.

### 6.2 TareaForm (derivada, no Figma)
- **Header:** atrás, “Nueva tarea” o “Editar tarea”.
- **Banner error** general (solo envío/API).
- **Campos:** Título* (contador 0/150), Descripción (multilínea, 0/500), Fecha* y Hora* (dos campos), Prioridad chips (default Media), Categoría selector (bottom sheet), Estado chips solo en editar.
- **Footer:** Cancelar, Crear tarea/Guardar cambios. Botón principal deshabilitado y “Guardando...” al enviar.
- **Estados:** carga inicial en editar, validación inline, error API sin perder datos, confirmación al descartar cambios.

## 7. Diagramas Mermaid

### 7.1 Navegación módulo tareas
```mermaid
flowchart TD
  A[Drawer/Tabs] --> B[TareasLista]
  B -->|+| C[TareaForm crear]
  B -->|tocar tarjeta| D[TareaDetalle]
  D -->|editar| E[TareaForm editar]
  C -->|guardar/cancelar| B
  E -->|guardar/cancelar| D
  D -->|eliminar confirmado| B
  C --> F[CategoryPickerSheet]
  E --> F
  F --> G[Crear categoría]
  G --> F
```

### 7.2 Secuencia crear tarea
```mermaid
sequenceDiagram
  participant U as Usuario
  participant F as TareaForm
  participant H as useTareaForm
  participant S as tareasService
  participant API as FastAPI

  U->>F: Completa campos y toca Crear
  F->>H: validate()
  alt Inválido
    H-->>F: errores inline
  else Válido
    H->>S: crear(payload ISO UTC)
    S->>API: POST /api/tareas
    alt Éxito 201
      API-->>S: Tarea
      S-->>H: tarea creada
      H-->>F: toast éxito + navegar atrás
    else Error/red
      API-->>S: 400/422/401/timeout
      S-->>H: error normalizado
      H-->>F: mostrar error, conservar datos
    end
  end
```

### 7.3 Secuencia editar + completar + eliminar
```mermaid
sequenceDiagram
  participant U as Usuario
  participant D as TareaDetalle
  participant S as tareasService
  participant API as FastAPI

  U->>D: Marcar completada
  D->>D: update optimista
  D->>S: PATCH /estado
  S->>API: PATCH /api/tareas/{id}/estado
  alt Falla
    API-->>S: error
    S-->>D: revertir + toast error
  else OK
    API-->>S: Tarea
    S-->>D: reconciliar estado
  end

  U->>D: Eliminar
  D->>D: ConfirmDialog
  U->>D: Confirmar
  D->>S: DELETE /api/tareas/{id}
  S->>API: DELETE
  API-->>S: 204
  S-->>D: volver lista + toast "Tarea eliminada."
```

### 7.4 Estados de carga/error/datos
```mermaid
stateDiagram-v2
  [*] --> Loading
  Loading --> Success: datos recibidos
  Loading --> Empty: lista vacía
  Loading --> Error: fallo red/API
  Error --> Loading: Reintentar
  Success --> Refreshing: pull-to-refresh / mutación
  Refreshing --> Success
  Refreshing --> Error
  Empty --> Loading: crear/refrescar
```

## 8. Backlog técnico

| Código | Nombre | HU | Descripción | Prioridad | Dep. | Est. | Criterio finalización | Evidencia |
|---|---|---|---:|---|---|---:|---|---|
| T-CR01 | Tipos y contratos tareas | HU-T01..07 | Ajustar tipos Tarea/Nota/Categoria/request/response según backend real | Must | — | 2h | Typecheck OK, sin `any` innecesario | diff + tsc |
| T-CR02 | tareasService CRUD | HU-T01..06 | Implementar listar/obtener/crear/actualizar/cambiarEstado/eliminar/listarNotas/crearNota | Must | T-CR01 | 3h | Servicios usan cliente central, sin fetch en pantalla | pruebas API |
| T-CR03 | useTareas + filtros | HU-T02,04,05 | Lista, búsqueda, filtros, refresh, optimista completar/eliminar | Must | T-CR02 | 3h | Lista se actualiza al mutar | video |
| T-CR04 | useTareaForm | HU-T01,03,07 | Estado form, validación, dirty, precarga edición, envío | Must | T-CR02 | 3h | Valida campos y conserva datos en error | prueba |
| T-CR05 | Componentes base badges/selectores | HU-T01..04 | PriorityBadge, StatusBadge, PrioritySelector, StatusSelector | Must | T-CR01 | 2h | Texto+color, reusable | captura |
| T-CR06 | CategoryPickerSheet | HU-T01,07 | Bottom sheet, seleccionar, crear categoría con paleta | Must | T-CR02,05 | 4h | Crea y selecciona categoría | video |
| T-CR07 | TaskCard + lista completa | HU-T02,04 | Tocar abre detalle, círculo completa, vencida, skeleton/empty/error | Must | T-CR03,05 | 3h | Lista útil y con estados | captura |
| T-CR08 | TareaDetalle | HU-T02,04,05,06 | Detalle completo, notas, acciones pie, 404/401 | Must | T-CR02,05 | 4h | Detalle muestra todo y maneja errores | video |
| T-CR09 | TareaForm crear/editar | HU-T01,03 | Pantalla form, DateTimeField, validación, crear/editar, descartar cambios | Must | T-CR04,06 | 5h | Crear y editar OK | prueba E2E manual |
| T-CR10 | Integrar crear categoría en form | HU-T07 | POST categoría desde sheet y selección automática | Should | T-CR06,09 | 2h | No sale del flujo | prueba |
| T-CR11 | Navegación stack tareas | HU-T02,03 | Rutas TareasLista/TareaDetalle/TareaForm con id | Must | T-CR07..09 | 2h | Params solo id | revisión |
| T-CR12 | Optimismo estado + reversión | HU-T04 | Completar/reabrir desde lista y detalle | Must | T-CR03,08 | 2h | Reversión en fallo | prueba red off |
| T-CR13 | ConfirmDialog eliminar | HU-T05 | Confirmar/cancelar, 404 tratado | Must | T-CR08 | 1h | No elimina sin confirmar | prueba |
| T-CR14 | Notas de tarea | HU-T06 | Listar/crear nota, estados loading/empty/error | Should | T-CR08 | 2h | Nota aparece tras crear | prueba |
| T-CR15 | Toast/snackbar y errores normalizados | HU-T01..05 | Mensajes éxito/error, 401 logout, 404 refresh | Must | T-CR02 | 2h | Mensajes claros | prueba |
| T-CR16 | Pruebas manuales checklist | Todos | Ejecutar checklist sección 9 | Must | T-CR01..15 | 3h | Casos críticos pasan | acta |

## 9. Observaciones al diseño

| # | Observación | Impacto | Decisión propuesta |
|---|---|---|---|
| O-01 | Inconsistencia prioridad: Figma móvil Tareas usa MEDIA verde/BAJA naranja; web/leyenda calendario invierten | Confusión usuario | Usar **ALTA rojo, MEDIA verde, BAJA naranja** en móvil y documentar; unificar calendario |
| O-02 | Figma no trae detalle/formulario/eliminar/notas | Falta flujo CRUD | Crear pantallas derivadas con tokens Figma |
| O-03 | Lista no muestra editar/eliminar explícito | Descubribilidad | Tocar tarjeta abre detalle; editar/eliminar en detalle; *Could*: swipe |
| O-04 | “Vencida” no existe en API | Estado visual necesario | Calcular en dispositivo, badge texto+color |
| O-05 | PUT backend ignora null | No se puede borrar descripción con null | Probar enviar `""`; si falla, brecha backend |
| O-06 | Crear categoría desde form requiere color | UI extra | Usar paleta de Configuración (6 colores) en sheet |

## 10. Checklist Etapa 1 (autochequeo)

- [x] Cada operación CRUD (C,R-lista,R-detalle,U-editar,U-estado,D) tiene HU, pantalla, API y tarea backlog.
- [x] Campos/orden/defaults/mensajes alineados con web.
- [x] Pantallas derivadas marcadas y con estilo Figma.
- [x] Controles web adaptados a táctil con justificación (CMP).
- [x] Estados carga/vacío/error/éxito definidos.
- [x] Inconsistencia colores prioridad documentada.
- [x] No se inventaron endpoints; brechas registradas.

**Etapa 1 lista. Esperando autorización: `Aprobado, implementa el CRUD de tareas`.**
