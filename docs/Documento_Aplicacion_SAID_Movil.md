# Documento de la aplicación — SAID Móvil

**Proyecto:** SAID — Sistema de Aprendizaje Interactivo Digital  
**Módulo móvil:** Gestión de tareas académicas y personales  
**Aplicación:** `said-mobile`  
**Tecnologías:** React Native + Expo + TypeScript + FastAPI + PostgreSQL  
**Plataforma objetivo:** Android  
**Fecha de elaboración:** Diciembre de 2026  
**Aprendiz(es):** _[Completar nombres]_  
**Instructor:** _[Completar nombre]_  
**Ficha:** _[Completar número de ficha]_

> **Nota sobre las capturas:** este documento no incluye las imágenes incrustadas. En cada sección se dejó un **comentario** y un **espacio visible** con el código, el nombre, la descripción y la ruta sugerida de cada captura. Solo debes tomar la imagen, guardarla en `docs/capturas/` con el nombre indicado e insertarla en el espacio correspondiente.

---

## 1. Introducción

Este documento describe la aplicación móvil **SAID (Sistema de Aprendizaje Interactivo Digital)**, desarrollada como módulo móvil del proyecto formativo. Presenta las funcionalidades implementadas, la arquitectura utilizada, el procedimiento seguido para ejecutar la aplicación con **Expo Go** y el proceso de conversión a **APK** mediante **EAS Build**.

El documento sirve como evidencia técnica y funcional del trabajo realizado, y complementa los entregables de análisis y diseño que se encuentran en la carpeta `docs/`:

- `docs/Etapa1_Analisis_Diseno_SAID_Movil.md`
- `docs/Etapa1_CRUD_Tareas_SAID_Movil.md`
- `docs/Explicacion_Codigo_SAID_Movil.md`
- `docs/Guia_Ejecucion_y_Handoff_SAID_Movil.md`
- `docs/DEPLOY.md`

---

## 2. Descripción general de la aplicación

### 2.1. ¿Qué es SAID?

SAID es una aplicación móvil que permite a un estudiante **organizar sus tareas académicas y personales** desde el celular. La aplicación se conecta a una API REST desarrollada con FastAPI y a una base de datos PostgreSQL, de modo que la información del usuario se conserva y se consulta en línea.

### 2.2. Problema que resuelve

Los estudiantes suelen anotar sus pendientes en papeles, chats o aplicaciones genéricas que no relacionan las tareas con categorías, fechas de vencimiento, prioridades, recordatorios ni seguimiento. Esto dificulta saber qué deben hacer primero, qué está vencido y cómo va su cumplimiento.

### 2.3. Solución propuesta

La aplicación ofrece:

- Registro e inicio de sesión con autenticación mediante token.
- Panel de resumen con tareas pendientes, en proceso, próximas a vencer y terminadas.
- Gestión completa de tareas: crear, consultar, editar, completar, reabrir y eliminar.
- Búsqueda y filtros por estado.
- Categorías con color para clasificar las tareas.
- Notas asociadas a cada tarea.
- Calendario del mes actual.
- Recordatorios de tareas próximas a vencer.
- Listado de notificaciones.
- Seguimiento del historial de cambios.
- Perfil del usuario y cierre de sesión.
- Configuración de categorías.

### 2.4. Usuario principal

El usuario principal es el **estudiante**, quien necesita consultar y actualizar sus tareas desde el teléfono. El modelo de datos también contempla el rol **administrador**, aunque la interfaz móvil está enfocada en la experiencia del estudiante.

### 2.5. Alcance de la primera versión

| Incluye | No incluye (versión posterior) |
|---|---|
| Registro e inicio de sesión | Recuperación de contraseña |
| CRUD de tareas | Notificaciones push reales |
| Categorías y colores | Sincronización sin conexión |
| Notas por tarea | Notas independientes con backend real |
| Calendario simplificado | Calendario con cuadrícula completa |
| Recordatorios por rango de días | Presupuestos, estadísticas avanzadas |
| Historial de cambios | Edición avanzada de perfil |
| Perfil y cierre de sesión | Pagos o integraciones externas |

---

## 3. Tecnologías y arquitectura

### 3.1. Tecnologías utilizadas

| Tecnología | Versión / uso |
|---|---|
| React Native | 0.88.1 |
| Expo SDK | 58 |
| React | 19.3.0 |
| TypeScript | 6.0.3 |
| React Navigation | Stack, Drawer y Bottom Tabs |
| Axios | Cliente HTTP con interceptores |
| Expo SecureStore | Almacenamiento seguro del token |
| FastAPI | API REST del backend |
| PostgreSQL | Base de datos |
| Neon | Base de datos en la nube |
| Render | Despliegue del backend con HTTPS |
| EAS Build | Generación del APK en la nube |

### 3.2. Arquitectura por responsabilidades

La aplicación está organizada por capas para evitar que toda la lógica quede en las pantallas:

| Capa | Ubicación | Responsabilidad |
|---|---|---|
| Pantallas | `src/screens/` | Presentar la interfaz y manejar la interacción del usuario |
| Componentes | `src/components/` | Elementos reutilizables de interfaz |
| Navegación | `src/navigation/` | Stack de autenticación, Drawer y Tabs |
| Servicios | `src/services/` | Llamadas HTTP a la API y almacenamiento del token |
| Contexto | `src/context/` | Estado global de autenticación |
| Configuración | `src/config/` | URL de la API según el entorno |
| Tipos | `src/types/` | Contratos TypeScript alineados al backend |
| Utilidades | `src/utils/` | Formato de fechas, estados, errores y vencimientos |
| Tema | `src/theme/` | Colores, tipografía y espaciados |
| Mocks | `src/services/mocks/` | Datos temporales para funcionalidades sin endpoint |

### 3.3. Estructura de carpetas

```text
said-mobile/
├── App.tsx
├── index.ts
├── app.json
├── eas.json
├── .env.example
├── scripts/
│   └── set-api-url.mjs
└── src/
    ├── components/
    │   ├── tasks/
    │   │   ├── TaskCard.tsx
    │   │   └── TaskBadges.tsx
    │   └── ui/
    │       ├── AppButton.tsx
    │       ├── AppInput.tsx
    │       ├── ConfirmDialog.tsx
    │       ├── Screen.tsx
    │       └── StateBlock.tsx
    ├── config/
    │   └── env.ts
    ├── context/
    │   └── AuthContext.tsx
    ├── navigation/
    │   └── AppNavigator.tsx
    ├── screens/
    │   ├── auth/
    │   ├── calendar/
    │   ├── home/
    │   ├── notes/
    │   ├── notifications/
    │   ├── profile/
    │   ├── reminders/
    │   ├── settings/
    │   ├── tasks/
    │   └── tracking/
    ├── services/
    │   ├── http/client.ts
    │   ├── mocks/notes.mock.ts
    │   ├── authService.ts
    │   ├── categoryService.ts
    │   ├── notificationService.ts
    │   ├── taskService.ts
    │   └── tokenStorage.ts
    ├── theme/
    ├── types/
    │   └── models.ts
    └── utils/
        ├── apiError.ts
        └── format.ts
```

### 3.4. Navegación

| Navegador | Pantallas |
|---|---|
| Stack de autenticación | `Login`, `Register` |
| Stack principal | `Root`, `TaskForm`, `TaskDetail` |
| Drawer | Inicio, Calendario, Tareas, Notas, Recordatorios, Notificaciones, Seguimiento, Perfil, Configuración |
| Bottom Tabs | Inicio, Calendario, Notas, Perfil |

La navegación cambia automáticamente según el estado de autenticación: si no hay sesión se muestra el login; si hay sesión se muestra el Drawer con las pestañas.

### 3.5. Seguridad

- El token JWT se guarda en **Expo SecureStore**, no en texto plano.
- El cliente Axios agrega automáticamente `Authorization: Bearer <token>`.
- Si la API responde **401**, el contexto de autenticación cierra la sesión.
- La aplicación móvil **no contiene credenciales de la base de datos**; solo usa la URL pública de la API mediante `EXPO_PUBLIC_API_URL`.
- En producción la API se consume por **HTTPS**.
- Las validaciones del celular mejoran la experiencia, pero el backend es quien valida la autorización y los datos.
- `usesCleartextTraffic` está habilitado en `app.json` para pruebas locales con HTTP; en producción la URL configurada es HTTPS.

### 3.6. Integración con la API

| Método | Endpoint | Uso en la app | Pantalla que lo consume |
|---|---|---|---|
| POST | `/api/auth/registro` | Crear usuario | Registro |
| POST | `/api/auth/login` | Iniciar sesión | Login |
| GET | `/api/auth/perfil` | Recuperar perfil | Inicio de sesión / Perfil |
| PUT | `/api/auth/perfil` | Actualizar perfil | Perfil (servicio disponible) |
| GET | `/api/tareas` | Listar tareas | Inicio / Tareas / Recordatorios |
| POST | `/api/tareas` | Crear tarea | Formulario de tarea |
| GET | `/api/tareas/{id}` | Consultar detalle | Detalle de tarea |
| PUT | `/api/tareas/{id}` | Editar tarea | Formulario de tarea |
| DELETE | `/api/tareas/{id}` | Eliminar tarea | Detalle de tarea |
| PATCH | `/api/tareas/{id}/estado` | Cambiar estado | Lista / Detalle |
| GET | `/api/tareas/calendario` | Tareas del mes | Calendario |
| GET | `/api/tareas/dashboard/resumen` | Resumen del panel | Inicio |
| GET | `/api/tareas/recordatorios/proximos` | Tareas próximas | Inicio / Recordatorios |
| GET | `/api/tareas/{id}/notas` | Notas de una tarea | Detalle de tarea |
| POST | `/api/tareas/{id}/notas` | Agregar nota | Detalle de tarea |
| DELETE | `/api/tareas/{id}/notas/{id_nota}` | Eliminar nota | Detalle de tarea |
| GET | `/api/categorias` | Listar categorías | Formulario / Configuración |
| POST | `/api/categorias` | Crear categoría | Formulario / Configuración |
| PUT | `/api/categorias/{id}` | Editar categoría | Servicio disponible |
| DELETE | `/api/categorias/{id}` | Eliminar categoría | Configuración |
| GET | `/api/notificaciones` | Listar notificaciones | Notificaciones |
| POST | `/api/notificaciones` | Crear notificación | Servicio disponible |
| PUT | `/api/notificaciones/{id}` | Actualizar notificación | Servicio disponible |
| DELETE | `/api/notificaciones/{id}` | Eliminar notificación | Servicio disponible |
| GET | `/api/historial` | Consultar historial | Seguimiento |
| GET | `/api/historial/tarea/{id}` | Historial de una tarea | Servicio disponible |

---

## 4. Funcionalidades implementadas

### 4.1. Resumen de funcionalidades

| Código | Funcionalidad | Descripción | Estado |
|---|---|---|---|
| RF-01 | Registro | Crea un usuario y devuelve el token | Implementado |
| RF-02 | Inicio de sesión | Autentica al usuario con correo y contraseña | Implementado |
| RF-03 | Panel de inicio | Muestra contadores y tareas pendientes/próximas | Implementado |
| RF-04 | Listado de tareas | Lista, busca y filtra tareas por estado | Implementado |
| RF-05 | Crear tarea | Registra título, descripción, fecha, prioridad y categoría | Implementado |
| RF-06 | Editar tarea | Modifica los datos y el estado de una tarea | Implementado |
| RF-07 | Detalle de tarea | Muestra información completa y notas | Implementado |
| RF-08 | Cambiar estado | Marca como terminada o pendiente con actualización optimista | Implementado |
| RF-09 | Eliminar tarea | Elimina con diálogo de confirmación | Implementado |
| RF-10 | Notas por tarea | Lista y agrega notas de hasta 500 caracteres | Implementado |
| RF-11 | Categorías | Crea, lista y elimina categorías con color | Implementado |
| RF-12 | Calendario | Muestra las tareas del mes actual | Implementado (simplificado) |
| RF-13 | Recordatorios | Filtra tareas próximas a vencer por días | Implementado |
| RF-14 | Notificaciones | Lista las notificaciones del usuario | Implementado |
| RF-15 | Seguimiento | Muestra el historial de cambios de las tareas | Implementado |
| RF-16 | Notas independientes | Notas generales con datos mock | Implementado con mock |
| RF-17 | Perfil | Muestra los datos del usuario y permite cerrar sesión | Implementado |
| RF-18 | Configuración | Gestiona categorías | Implementado |

### 4.2. Registro de usuario

Permite crear una cuenta con nombre, apellido, correo y contraseña. Valida que todos los campos estén completos y que la contraseña tenga mínimo 6 caracteres. Si el registro es exitoso, el backend devuelve el token y el usuario queda autenticado.

**Evidencia:**

> **CAP-01 — Pantalla de registro**
> **Qué debe mostrar:** el formulario con los campos Nombre, Apellido, Correo, Contraseña y el botón “Registrarme”.
> **Dónde se toma:** app abierta en el celular, después de tocar “Crear cuenta”.
> **Archivo sugerido:** `docs/capturas/CAP-01-registro.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-01 — REGISTRO
>      Insertar aquí la imagen: docs/capturas/CAP-01-registro.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-01 ]**
>
> <!-- ==================== FIN CAP-01 ============================ -->

### 4.3. Inicio de sesión

El usuario ingresa correo y contraseña. La app envía las credenciales a `POST /api/auth/login`, guarda el token en SecureStore y carga el perfil. Si los datos son incorrectos o no hay conexión, se muestra un mensaje claro.

**Evidencia:**

> **CAP-02 — Pantalla de inicio de sesión**
> **Qué debe mostrar:** el logo SAID, el subtítulo “Sistema de Aprendizaje Interactivo Digital”, los campos Correo y Contraseña y los botones “Iniciar sesión” y “Crear cuenta”.
> **Dónde se toma:** app abierta sin sesión.
> **Archivo sugerido:** `docs/capturas/CAP-02-login.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-02 — LOGIN
>      Insertar aquí la imagen: docs/capturas/CAP-02-login.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-02 ]**
>
> <!-- ==================== FIN CAP-02 ============================ -->

### 4.4. Panel de inicio o dashboard

Después de iniciar sesión, la app consulta tres servicios en paralelo: resumen del dashboard, tareas pendientes y tareas próximas a vencer. Muestra cuatro tarjetas con los contadores de **Pendientes**, **En proceso**, **Vence en 3 días** y **Tareas terminadas**, además de las listas de tareas pendientes y próximas a vencer.

**Evidencia:**

> **CAP-03 — Panel de inicio**
> **Qué debe mostrar:** el título SAID, las cuatro tarjetas de resumen, la sección “Tareas Pendientes” y la sección “Próximas a Vencer”.
> **Dónde se toma:** app abierta con una sesión activa.
> **Archivo sugerido:** `docs/capturas/CAP-03-inicio.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-03 — INICIO
>      Insertar aquí la imagen: docs/capturas/CAP-03-inicio.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-03 ]**
>
> <!-- ==================== FIN CAP-03 ============================ -->

### 4.5. Menú lateral o Drawer

El menú lateral permite acceder a todas las secciones de la aplicación: Inicio, Calendario, Tareas, Notas, Recordatorios, Notificaciones, Seguimiento, Perfil y Configuración. Se abre tocando el ícono de menú del encabezado o deslizando desde el borde izquierdo.

**Evidencia:**

> **CAP-04 — Menú lateral desplegado**
> **Qué debe mostrar:** el menú con todas las opciones y el usuario autenticado.
> **Dónde se toma:** app con sesión activa, menú abierto.
> **Archivo sugerido:** `docs/capturas/CAP-04-menu-lateral.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-04 — MENÚ LATERAL
>      Insertar aquí la imagen: docs/capturas/CAP-04-menu-lateral.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-04 ]**
>
> <!-- ==================== FIN CAP-04 ============================ -->

### 4.6. Listado, búsqueda y filtros de tareas

La pantalla de tareas muestra todas las tareas del usuario. Permite:

- Buscar por título o categoría.
- Filtrar por estado: Todas, Pendientes, En progreso y Completadas.
- Actualizar la lista deslizando hacia abajo (pull-to-refresh).
- Marcar una tarea como terminada o reabrirla directamente desde la tarjeta.
- Abrir el detalle al tocar una tarjeta.
- Crear una tarea con el botón “+ Nueva tarea”.

La búsqueda y el filtro se aplican en el dispositivo sobre la lista ya cargada.

**Evidencia:**

> **CAP-05 — Listado de tareas con búsqueda y filtros**
> **Qué debe mostrar:** el botón “+ Nueva tarea”, el campo de búsqueda, los chips de estado y varias tarjetas de tarea.
> **Dónde se toma:** menú lateral → Tareas.
> **Archivo sugerido:** `docs/capturas/CAP-05-lista-tareas.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-05 — LISTA DE TAREAS
>      Insertar aquí la imagen: docs/capturas/CAP-05-lista-tareas.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-05 ]**
>
> <!-- ==================== FIN CAP-05 ============================ -->

### 4.7. Crear y editar tareas

El formulario permite registrar o editar una tarea con:

- Título obligatorio (máximo 150 caracteres).
- Descripción opcional (máximo 500 caracteres).
- Fecha y hora de vencimiento mediante selector nativo.
- Prioridad: alta, media o baja.
- Categoría obligatoria.
- Estado (solo visible cuando se edita una tarea existente).

El formulario valida los datos antes de enviarlos y muestra mensajes de error si faltan campos o si la API falla.

**Evidencia:**

> **CAP-06 — Formulario de nueva tarea**
> **Qué debe mostrar:** los campos Título, Descripción, Fecha y hora, Prioridad, Categoría y los botones “Crear tarea” y “Cancelar”.
> **Dónde se toma:** Tareas → “+ Nueva tarea”.
> **Archivo sugerido:** `docs/capturas/CAP-06-formulario-tarea.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-06 — FORMULARIO DE TAREA
>      Insertar aquí la imagen: docs/capturas/CAP-06-formulario-tarea.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-06 ]**
>
> <!-- ==================== FIN CAP-06 ============================ -->

### 4.8. Selector y creación de categorías

Desde el formulario se abre un panel inferior con las categorías disponibles. Cada categoría muestra su color. Si no existe la categoría deseada, el usuario puede crear una nueva escribiendo el nombre y seleccionando un color de la paleta.

**Evidencia:**

> **CAP-07 — Selector de categoría y creación de una nueva categoría**
> **Qué debe mostrar:** el panel inferior con las categorías, la opción “+ Crear nueva categoría”, el campo de nombre y la paleta de colores.
> **Dónde se toma:** formulario de tarea → campo Categoría.
> **Archivo sugerido:** `docs/capturas/CAP-07-categorias.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-07 — CATEGORÍAS
>      Insertar aquí la imagen: docs/capturas/CAP-07-categorias.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-07 ]**
>
> <!-- ==================== FIN CAP-07 ============================ -->

### 4.9. Detalle de tarea y notas

El detalle muestra la prioridad, el estado, la categoría, el título, la descripción, la fecha de vencimiento y las notas. Desde esta pantalla se puede:

- Marcar la tarea como completada o pendiente.
- Editar la tarea.
- Eliminar la tarea con confirmación.
- Agregar notas de hasta 500 caracteres.

Si la tarea ya no existe, la app muestra el mensaje “Esta tarea ya no existe”.

**Evidencia:**

> **CAP-08 — Detalle de tarea con notas**
> **Qué debe mostrar:** las etiquetas de prioridad y estado, el título, la categoría, la descripción, la fecha, la sección “Notas” y los botones de acción.
> **Dónde se toma:** Tareas → tocar una tarjeta.
> **Archivo sugerido:** `docs/capturas/CAP-08-detalle-tarea.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-08 — DETALLE DE TAREA
>      Insertar aquí la imagen: docs/capturas/CAP-08-detalle-tarea.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-08 ]**
>
> <!-- ==================== FIN CAP-08 ============================ -->

### 4.10. Confirmación de eliminación

Antes de eliminar una tarea, la app muestra un diálogo de confirmación para evitar borrados accidentales. Si el usuario confirma, se llama a `DELETE /api/tareas/{id}` y se regresa a la pantalla anterior.

**Evidencia:**

> **CAP-09 — Diálogo de confirmación para eliminar una tarea**
> **Qué debe mostrar:** el mensaje “¿Eliminar esta tarea? Esta acción no se puede deshacer.” y los botones Cancelar/Eliminar.
> **Dónde se toma:** detalle de tarea → “Eliminar”.
> **Archivo sugerido:** `docs/capturas/CAP-09-confirmar-eliminar.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-09 — CONFIRMAR ELIMINACIÓN
>      Insertar aquí la imagen: docs/capturas/CAP-09-confirmar-eliminar.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-09 ]**
>
> <!-- ==================== FIN CAP-09 ============================ -->

### 4.11. Calendario

La pantalla de calendario consulta las tareas del mes actual mediante `GET /api/tareas/calendario` y las muestra como una lista de tarjetas. Es una primera versión simplificada; la cuadrícula completa del mes queda como mejora posterior.

**Evidencia:**

> **CAP-10 — Pantalla de calendario**
> **Qué debe mostrar:** el título “Calendario”, el texto de vista simplificada y las tareas del mes (o el estado vacío).
> **Dónde se toma:** menú lateral → Calendario.
> **Archivo sugerido:** `docs/capturas/CAP-10-calendario.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-10 — CALENDARIO
>      Insertar aquí la imagen: docs/capturas/CAP-10-calendario.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-10 ]**
>
> <!-- ==================== FIN CAP-10 ============================ -->

### 4.12. Recordatorios

La pantalla de recordatorios permite elegir un rango de días (1, 3, 7 o 15) y consulta las tareas próximas a vencer con `GET /api/tareas/recordatorios/proximos`. Es útil para priorizar lo que debe entregarse pronto.

**Evidencia:**

> **CAP-11 — Pantalla de recordatorios con filtro por días**
> **Qué debe mostrar:** el título “Recordatorios”, los botones 1/3/7/15 días y la lista de tareas próximas a vencer.
> **Dónde se toma:** menú lateral → Recordatorios.
> **Archivo sugerido:** `docs/capturas/CAP-11-recordatorios.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-11 — RECORDATORIOS
>      Insertar aquí la imagen: docs/capturas/CAP-11-recordatorios.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-11 ]**
>
> <!-- ==================== FIN CAP-11 ============================ -->

### 4.13. Notificaciones

La pantalla muestra las notificaciones registradas para el usuario, con el título de la tarea, el texto, la fecha, la periodicidad y si está activa. En esta versión la pantalla es de consulta; la creación y edición de notificaciones están disponibles en el servicio, pero no se exponen en la interfaz.

**Evidencia:**

> **CAP-12 — Listado de notificaciones**
> **Qué debe mostrar:** el título “Notificaciones” y las tarjetas con texto, fecha, periodicidad y estado.
> **Dónde se toma:** menú lateral → Notificaciones.
> **Archivo sugerido:** `docs/capturas/CAP-12-notificaciones.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-12 — NOTIFICACIONES
>      Insertar aquí la imagen: docs/capturas/CAP-12-notificaciones.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-12 ]**
>
> <!-- ==================== FIN CAP-12 ============================ -->

### 4.14. Seguimiento e historial

La pantalla de seguimiento consulta `GET /api/historial` y muestra cuántos registros hay, cuántos cambios pasaron a “En proceso” y cuántos a “Terminada”. También presenta una bitácora con las últimas 20 novedades.

**Evidencia:**

> **CAP-13 — Pantalla de seguimiento e historial**
> **Qué debe mostrar:** las tarjetas de conteo y la “Bitácora de cambios”.
> **Dónde se toma:** menú lateral → Seguimiento.
> **Archivo sugerido:** `docs/capturas/CAP-13-seguimiento.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-13 — SEGUIMIENTO
>      Insertar aquí la imagen: docs/capturas/CAP-13-seguimiento.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-13 ]**
>
> <!-- ==================== FIN CAP-13 ============================ -->

### 4.15. Notas independientes (mock local)

La pantalla de notas generales permite crear notas con título y contenido. Como el backend actual no tiene un endpoint `/api/notas`, esta funcionalidad usa un **mock local en memoria** (`src/services/mocks/notes.mock.ts`). La propia pantalla muestra el aviso “Fuente temporal: mock local (G-1)”. Las notas se pierden al reiniciar la aplicación.

**Evidencia:**

> **CAP-14 — Pantalla de notas independientes**
> **Qué debe mostrar:** el aviso de mock local, los campos Título/Contenido, el botón “Crear nota” y las notas de ejemplo.
> **Dónde se toma:** menú lateral → Notas.
> **Archivo sugerido:** `docs/capturas/CAP-14-notas.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-14 — NOTAS
>      Insertar aquí la imagen: docs/capturas/CAP-14-notas.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-14 ]**
>
> <!-- ==================== FIN CAP-14 ============================ -->

### 4.16. Perfil y cierre de sesión

El perfil muestra el nombre, el apellido y el correo del usuario autenticado. El botón “Cerrar sesión” pide confirmación, elimina el token de SecureStore y regresa al login.

**Evidencia:**

> **CAP-15 — Perfil del usuario**
> **Qué debe mostrar:** el avatar, el nombre completo, el correo y el botón “Cerrar sesión”.
> **Dónde se toma:** menú lateral → Perfil.
> **Archivo sugerido:** `docs/capturas/CAP-15-perfil.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-15 — PERFIL
>      Insertar aquí la imagen: docs/capturas/CAP-15-perfil.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-15 ]**
>
> <!-- ==================== FIN CAP-15 ============================ -->

### 4.17. Configuración de categorías

La pantalla de configuración permite crear una categoría con nombre y color, listar las categorías existentes y eliminarlas. Si una categoría está en uso, el backend puede rechazar la eliminación y la app muestra el mensaje correspondiente.

**Evidencia:**

> **CAP-16 — Configuración de categorías**
> **Qué debe mostrar:** el formulario para crear una categoría, la paleta de colores y la lista de categorías con su opción de eliminar.
> **Dónde se toma:** menú lateral → Configuración.
> **Archivo sugerido:** `docs/capturas/CAP-16-configuracion.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-16 — CONFIGURACIÓN
>      Insertar aquí la imagen: docs/capturas/CAP-16-configuracion.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-16 ]**
>
> <!-- ==================== FIN CAP-16 ============================ -->

---

## 5. Cómo se logró ejecutar la aplicación con Expo Go

### 5.1. ¿Qué es Expo Go?

**Expo Go** es una aplicación que se instala en el celular y permite ejecutar proyectos de Expo sin generar un APK ni instalar Android Studio. El celular se conecta al servidor de desarrollo (Metro) que corre en el computador y descarga el código JavaScript de la aplicación.

Para este proyecto funciona porque las dependencias nativas utilizadas (`expo-secure-store`, `@react-native-community/datetimepicker`, `react-native-reanimated`, entre otras) están incluidas en Expo Go o son compatibles con él.

### 5.2. Requisitos

- Node.js LTS y npm instalados en el computador.
- Expo Go instalado en el celular Android (desde Google Play).
- Celular y computador conectados a la misma red Wi-Fi (o usar el modo túnel).
- Backend disponible. En este proyecto se usó la API pública desplegada en Render:

```text
https://said-api-zaq4.onrender.com
```

También se puede trabajar con el backend local, como se explica más adelante.

### 5.3. Configuración de la URL de la API

La app lee la variable `EXPO_PUBLIC_API_URL` desde el archivo `said-mobile/.env`:

```env
EXPO_PUBLIC_API_URL=https://said-api-zaq4.onrender.com
```

Opciones según el caso:

| Caso | URL recomendada |
|---|---|
| API pública en Render | `https://said-api-zaq4.onrender.com` |
| Emulador Android con backend local | `http://10.0.2.2:8000` |
| Celular físico con backend local | `http://IP_DEL_PC:8000` |

Para obtener la IP del computador en Windows:

```powershell
ipconfig
```

Se debe buscar la “Dirección IPv4” del adaptador Wi-Fi.

### 5.4. Pasos seguidos para ejecutar con Expo Go

1. Abrir una terminal y entrar a la carpeta de la app:

```powershell
cd said-mobile
```

2. Instalar las dependencias:

```powershell
npm install
```

3. Crear o revisar el archivo `.env` con la URL de la API:

```powershell
copy .env.example .env
```

4. Iniciar el servidor de desarrollo limpiando la caché:

```powershell
npx expo start -c
```

5. En la terminal aparece un **código QR**. Abrir Expo Go en el celular y escanearlo. En iPhone se puede escanear con la cámara; en Android se escanea desde Expo Go.

6. Esperar a que Metro compile el proyecto. La app se abre en el celular.

7. Registrarse o iniciar sesión para probar las funcionalidades.

> **Nota:** si el celular y el computador no están en la misma red, se puede usar:
>
> ```powershell
> npx expo start --tunnel
> ```
>
> Este modo es más lento, pero permite conectarse desde otra red.

### 5.5. Ejecución con backend local (opcional)

Si se desea usar el backend del proyecto en lugar de la API pública:

1. Crear la base de datos PostgreSQL y ejecutar `SAID_COMPLETO-feature-backend/database/said_db.sql`.
2. Configurar `SAID_COMPLETO-feature-backend/backend/.env` con las credenciales locales.
3. Levantar el backend escuchando en toda la red:

```powershell
cd SAID_COMPLETO-feature-backend\backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

4. Cambiar `said-mobile/.env` por la IP local del computador:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.20:8000
```

5. Permitir el puerto 8000 en el Firewall de Windows si el celular no conecta.
6. Reiniciar Expo con `npx expo start -c`.

### 5.6. Problemas frecuentes y solución

| Problema | Causa probable | Solución |
|---|---|---|
| “Network Error” al iniciar sesión | URL de API incorrecta o backend apagado | Revisar `.env`, probar `/api/salud` y reiniciar con `npx expo start -c` |
| El celular no conecta con Expo Go | Red diferente o firewall | Usar la misma Wi-Fi, `--tunnel` o permitir el puerto en el firewall |
| La app tarda en responder | Render estaba dormido | Esperar cerca de 1 minuto o usar un monitor de disponibilidad |
| Error de Metro o caché | Dependencias o caché inconsistentes | `npx expo start -c` |
| Cambié la URL y no se refleja | Variables de entorno embebidas | Reiniciar Expo con `-c` |
| No aparecen datos | Backend sin conexión a la base de datos | Revisar `/docs` y `/api/salud` del backend |

### 5.7. Evidencias de la ejecución con Expo Go

> **CAP-17 — Terminal con Expo iniciado y código QR**
> **Qué debe mostrar:** la terminal de PowerShell después de ejecutar `npx expo start -c`, con el código QR y la URL `exp://...` o `http://...`.
> **Dónde se toma:** computador, ventana de terminal.
> **Archivo sugerido:** `docs/capturas/CAP-17-expo-start.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-17 — EXPO START / QR
>      Insertar aquí la imagen: docs/capturas/CAP-17-expo-start.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-17 ]**
>
> <!-- ==================== FIN CAP-17 ============================ -->

> **CAP-18 — Expo Go conectado al proyecto**
> **Qué debe mostrar:** la app Expo Go en el celular cargando el proyecto SAID, o la pantalla de Expo Go con el proyecto reciente.
> **Dónde se toma:** celular, después de escanear el QR.
> **Archivo sugerido:** `docs/capturas/CAP-18-expo-go.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-18 — EXPO GO
>      Insertar aquí la imagen: docs/capturas/CAP-18-expo-go.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-18 ]**
>
> <!-- ==================== FIN CAP-18 ============================ -->

> **CAP-19 — Inicio de sesión de SAID dentro de Expo Go**
> **Qué debe mostrar:** la pantalla de login de SAID abierta en Expo Go, con el nombre del proyecto o la barra de desarrollo de Expo visible.
> **Dónde se toma:** celular con Expo Go.
> **Archivo sugerido:** `docs/capturas/CAP-19-login-expo-go.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-19 — LOGIN EN EXPO GO
>      Insertar aquí la imagen: docs/capturas/CAP-19-login-expo-go.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-19 ]**
>
> <!-- ==================== FIN CAP-19 ============================ -->

> **CAP-20 — Panel de inicio de SAID dentro de Expo Go**
> **Qué debe mostrar:** el dashboard de SAID funcionando en Expo Go, con datos cargados desde la API.
> **Dónde se toma:** celular con Expo Go, después de iniciar sesión.
> **Archivo sugerido:** `docs/capturas/CAP-20-inicio-expo-go.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-20 — INICIO EN EXPO GO
>      Insertar aquí la imagen: docs/capturas/CAP-20-inicio-expo-go.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-20 ]**
>
> <!-- ==================== FIN CAP-20 ============================ -->

---

## 6. Cómo se convirtió la aplicación a APK

### 6.1. ¿Qué es EAS Build?

**EAS Build** es el servicio de Expo que compila la aplicación en la nube. No es necesario instalar Android Studio ni configurar Gradle localmente. EAS recibe el código, instala las dependencias, compila el proyecto Android, firma el APK y entrega un enlace de descarga.

### 6.2. Configuración del proyecto para el APK

El archivo `app.json` define:

```json
{
  "expo": {
    "name": "SAID",
    "slug": "said-mobile",
    "version": "1.0.0",
    "android": {
      "package": "com.said.movil",
      "versionCode": 1
    }
  }
}
```

El archivo `eas.json` define dos perfiles:

| Perfil | Tipo de salida | Uso |
|---|---|---|
| `preview` | APK | Instalación directa en el celular |
| `production` | AAB | Publicación en Google Play Store |

El perfil `preview` es el que se utilizó para generar el APK:

```json
{
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      },
      "env": {
        "EXPO_PUBLIC_API_URL": "https://said-api-zaq4.onrender.com"
      }
    }
  }
}
```

### 6.3. Pasos seguidos para generar el APK

1. Entrar a la carpeta de la app:

```powershell
cd said-mobile
```

2. Instalar dependencias si aún no se han instalado:

```powershell
npm install
```

3. Iniciar sesión en la cuenta de Expo/EAS:

```powershell
npm run eas:login
```

4. Verificar la cuenta autenticada:

```powershell
npm run eas:whoami
```

5. Actualizar la URL pública del backend en `.env` y `eas.json`:

```powershell
npm run set:api -- https://said-api-zaq4.onrender.com
```

6. Generar el APK con el perfil `preview`:

```powershell
npm run build:apk
```

También se puede usar la versión que espera a que termine la compilación:

```powershell
npm run build:apk:wait
```

7. EAS muestra el progreso en la terminal y entrega un enlace al panel de compilación. Al finalizar, se descarga el archivo `.apk`.

> **Nota:** en la primera compilación, EAS puede solicitar la creación de un **keystore** para firmar la aplicación. Se debe aceptar la opción recomendada por EAS.

### 6.4. Instalación del APK en el celular

1. Descargar el APK desde el enlace de EAS.
2. Transferirlo al celular por cable USB, Google Drive, correo o WhatsApp.
3. Abrir el archivo desde el celular.
4. Si Android lo solicita, permitir la instalación desde “Orígenes desconocidos” para la aplicación usada (Archivos, Chrome, etc.).
5. Tocar “Instalar”.
6. Abrir SAID desde el ícono instalado.

### 6.5. Consideraciones importantes

- La URL de la API se **incrusta en el APK** al momento de compilar porque `EXPO_PUBLIC_API_URL` es una variable pública de Expo. Si cambia la URL del backend, se debe volver a generar el APK.
- El APK del perfil `preview` es de **distribución interna**, no se publica automáticamente en Google Play.
- Para publicar en Google Play se usa el perfil `production`, que genera un **AAB**:

```powershell
npm run build:aab
```

- El backend debe estar disponible por HTTPS para que el APK funcione en cualquier red. La configuración actual apunta a Render.
- El plan gratuito de Render puede tardar alrededor de un minuto en despertar después de un periodo sin uso.

### 6.6. Evidencias de la conversión a APK

> **CAP-21 — Sesión de EAS iniciada**
> **Qué debe mostrar:** la terminal con el resultado de `npm run eas:login` o `npm run eas:whoami`, indicando el usuario autenticado.
> **Dónde se toma:** computador, terminal de PowerShell.
> **Archivo sugerido:** `docs/capturas/CAP-21-eas-login.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-21 — EAS LOGIN
>      Insertar aquí la imagen: docs/capturas/CAP-21-eas-login.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-21 ]**
>
> <!-- ==================== FIN CAP-21 ============================ -->

> **CAP-22 — Ejecución del comando de compilación**
> **Qué debe mostrar:** la terminal con el comando `npm run build:apk` y el inicio del proceso de EAS Build.
> **Dónde se toma:** computador, terminal de PowerShell dentro de `said-mobile`.
> **Archivo sugerido:** `docs/capturas/CAP-22-build-apk.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-22 — COMANDO BUILD APK
>      Insertar aquí la imagen: docs/capturas/CAP-22-build-apk.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-22 ]**
>
> <!-- ==================== FIN CAP-22 ============================ -->

> **CAP-23 — Compilación en progreso en EAS**
> **Qué debe mostrar:** el panel de EAS o la terminal con el estado “in progress”, “Compiling” o similar.
> **Dónde se toma:** navegador o terminal, durante la compilación.
> **Archivo sugerido:** `docs/capturas/CAP-23-build-progreso.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-23 — BUILD EN PROGRESO
>      Insertar aquí la imagen: docs/capturas/CAP-23-build-progreso.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-23 ]**
>
> <!-- ==================== FIN CAP-23 ============================ -->

> **CAP-24 — Compilación finalizada y enlace de descarga del APK**
> **Qué debe mostrar:** el estado “Finished” y el botón o enlace para descargar el archivo `.apk`.
> **Dónde se toma:** panel de EAS Build en el navegador.
> **Archivo sugerido:** `docs/capturas/CAP-24-build-finalizado.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-24 — BUILD FINALIZADO
>      Insertar aquí la imagen: docs/capturas/CAP-24-build-finalizado.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-24 ]**
>
> <!-- ==================== FIN CAP-24 ============================ -->

> **CAP-25 — Instalación del APK en el celular**
> **Qué debe mostrar:** la pantalla de Android instalando SAID o la advertencia de “Orígenes desconocidos” aceptada.
> **Dónde se toma:** celular Android.
> **Archivo sugerido:** `docs/capturas/CAP-25-instalacion-apk.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-25 — INSTALACIÓN DEL APK
>      Insertar aquí la imagen: docs/capturas/CAP-25-instalacion-apk.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-25 ]**
>
> <!-- ==================== FIN CAP-25 ============================ -->

> **CAP-26 — Aplicación abierta desde el APK instalado**
> **Qué debe mostrar:** el ícono de SAID en el celular y/o la app abierta desde la instalación, ya sin Expo Go.
> **Dónde se toma:** celular Android, pantalla de inicio o app abierta.
> **Archivo sugerido:** `docs/capturas/CAP-26-apk-instalado.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-26 — APK INSTALADO
>      Insertar aquí la imagen: docs/capturas/CAP-26-apk-instalado.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-26 ]**
>
> <!-- ==================== FIN CAP-26 ============================ -->

---

## 7. Pruebas funcionales y estados de la interfaz

### 7.1. Pruebas sugeridas para la evidencia

| N.º | Prueba | Resultado esperado | Captura relacionada |
|---|---|---|---|
| 1 | Registrar un usuario nuevo | Usuario creado y sesión iniciada | CAP-01 |
| 2 | Cerrar sesión e iniciar de nuevo | Acceso al panel de inicio | CAP-02 / CAP-26 |
| 3 | Consultar el panel de inicio | Contadores y listas con datos | CAP-03 |
| 4 | Abrir el menú lateral | Acceso a todos los módulos | CAP-04 |
| 5 | Buscar y filtrar tareas | Lista filtrada correctamente | CAP-05 |
| 6 | Crear una tarea completa | Tarea visible en la lista | CAP-06 / CAP-07 |
| 7 | Abrir el detalle y agregar una nota | Nota visible en el detalle | CAP-08 |
| 8 | Marcar una tarea como terminada | Estado actualizado | CAP-08 |
| 9 | Editar una tarea | Cambios guardados | CAP-06 |
| 10 | Eliminar una tarea | Confirmación y eliminación | CAP-09 |
| 11 | Consultar calendario y recordatorios | Tareas del mes y próximas | CAP-10 / CAP-11 |
| 12 | Consultar notificaciones y seguimiento | Listados con datos | CAP-12 / CAP-13 |
| 13 | Crear una nota independiente | Nota agregada con mock local | CAP-14 |
| 14 | Consultar perfil y cerrar sesión | Regreso al login | CAP-15 |
| 15 | Crear y eliminar una categoría | Categoría actualizada | CAP-16 |
| 16 | Probar sin conexión o con API apagada | Mensaje de error y opción Reintentar | CAP-28 (opcional) |

### 7.2. Estados de interfaz implementados

- **Cargando:** componente `LoadingBlock` con indicador de actividad.
- **Error:** componente `ErrorBlock` con mensaje y botón “Reintentar”.
- **Vacío:** componente `EmptyBlock` con mensaje contextual.
- **Confirmación:** componente `ConfirmDialog` para acciones destructivas.
- **Actualización optimista:** al cambiar el estado de una tarea se actualiza la interfaz de inmediato y se revierte si falla la API.
- **Pull-to-refresh:** disponible en el listado de tareas.
- **Validaciones:** campos obligatorios, longitudes máximas, contraseña mínima y selección de categoría.

### 7.3. Evidencias opcionales de estados

> **CAP-27 — Estado vacío (sin tareas o sin resultados)**
> **Qué debe mostrar:** un mensaje como “Aún no tienes tareas” o “No hay tareas que coincidan con estos filtros”.
> **Dónde se toma:** lista de tareas sin datos o con un filtro sin coincidencias.
> **Archivo sugerido:** `docs/capturas/CAP-27-estado-vacio.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-27 — ESTADO VACÍO (OPCIONAL)
>      Insertar aquí la imagen: docs/capturas/CAP-27-estado-vacio.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-27 ]**
>
> <!-- ==================== FIN CAP-27 ============================ -->

> **CAP-28 — Error de conexión con la API**
> **Qué debe mostrar:** el mensaje de error y el botón “Reintentar” cuando el backend no responde.
> **Dónde se toma:** con el backend apagado o la URL incorrecta.
> **Archivo sugerido:** `docs/capturas/CAP-28-error-conexion.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-28 — ERROR DE CONEXIÓN (OPCIONAL)
>      Insertar aquí la imagen: docs/capturas/CAP-28-error-conexion.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-28 ]**
>
> <!-- ==================== FIN CAP-28 ============================ -->

> **CAP-29 — Validación de formulario**
> **Qué debe mostrar:** un mensaje de validación al intentar guardar sin título, sin categoría o con una contraseña corta.
> **Dónde se toma:** formulario de tarea o registro.
> **Archivo sugerido:** `docs/capturas/CAP-29-validacion.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-29 — VALIDACIÓN (OPCIONAL)
>      Insertar aquí la imagen: docs/capturas/CAP-29-validacion.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-29 ]**
>
> <!-- ==================== FIN CAP-29 ============================ -->

> **CAP-30 — Operación exitosa (tarea o categoría creada)**
> **Qué debe mostrar:** el mensaje de éxito o el registro recién creado en la lista.
> **Dónde se toma:** después de crear una tarea o una categoría.
> **Archivo sugerido:** `docs/capturas/CAP-30-exito.png`
>
> <!-- ============================================================
>      ESPACIO PARA LA CAPTURA CAP-30 — OPERACIÓN EXITOSA (OPCIONAL)
>      Insertar aquí la imagen: docs/capturas/CAP-30-exito.png
>      ============================================================ -->
>
> **[ ESPACIO PARA INSERTAR LA CAPTURA CAP-30 ]**
>
> <!-- ==================== FIN CAP-30 ============================ -->

---

## 8. Inventario de capturas

| Código | Captura | Sección | Qué debe mostrar | Archivo sugerido |
|---|---|---|---|---|
| CAP-01 | Registro | 4.2 | Formulario de registro | `CAP-01-registro.png` |
| CAP-02 | Inicio de sesión | 4.3 | Login con logo y campos | `CAP-02-login.png` |
| CAP-03 | Panel de inicio | 4.4 | Contadores y listas | `CAP-03-inicio.png` |
| CAP-04 | Menú lateral | 4.5 | Drawer desplegado | `CAP-04-menu-lateral.png` |
| CAP-05 | Lista de tareas | 4.6 | Búsqueda, filtros y tarjetas | `CAP-05-lista-tareas.png` |
| CAP-06 | Formulario de tarea | 4.7 | Campos y botones | `CAP-06-formulario-tarea.png` |
| CAP-07 | Categorías | 4.8 | Selector y creación | `CAP-07-categorias.png` |
| CAP-08 | Detalle de tarea | 4.9 | Datos y notas | `CAP-08-detalle-tarea.png` |
| CAP-09 | Confirmar eliminación | 4.10 | Diálogo de confirmación | `CAP-09-confirmar-eliminar.png` |
| CAP-10 | Calendario | 4.11 | Tareas del mes | `CAP-10-calendario.png` |
| CAP-11 | Recordatorios | 4.12 | Filtro por días | `CAP-11-recordatorios.png` |
| CAP-12 | Notificaciones | 4.13 | Listado | `CAP-12-notificaciones.png` |
| CAP-13 | Seguimiento | 4.14 | Conteos y bitácora | `CAP-13-seguimiento.png` |
| CAP-14 | Notas independientes | 4.15 | Mock local y notas | `CAP-14-notas.png` |
| CAP-15 | Perfil | 4.16 | Datos y cerrar sesión | `CAP-15-perfil.png` |
| CAP-16 | Configuración | 4.17 | Gestión de categorías | `CAP-16-configuracion.png` |
| CAP-17 | Expo Start y QR | 5.7 | Terminal con QR | `CAP-17-expo-start.png` |
| CAP-18 | Expo Go conectado | 5.7 | Proyecto cargado en Expo Go | `CAP-18-expo-go.png` |
| CAP-19 | Login en Expo Go | 5.7 | Login dentro de Expo Go | `CAP-19-login-expo-go.png` |
| CAP-20 | Inicio en Expo Go | 5.7 | Dashboard dentro de Expo Go | `CAP-20-inicio-expo-go.png` |
| CAP-21 | EAS login | 6.6 | Usuario autenticado en EAS | `CAP-21-eas-login.png` |
| CAP-22 | Comando de build | 6.6 | `npm run build:apk` | `CAP-22-build-apk.png` |
| CAP-23 | Build en progreso | 6.6 | Estado de compilación | `CAP-23-build-progreso.png` |
| CAP-24 | Build finalizado | 6.6 | Enlace de descarga del APK | `CAP-24-build-finalizado.png` |
| CAP-25 | Instalación del APK | 6.6 | Instalador de Android | `CAP-25-instalacion-apk.png` |
| CAP-26 | APK instalado | 6.6 | Ícono/app abierta sin Expo Go | `CAP-26-apk-instalado.png` |
| CAP-27 | Estado vacío | 7.3 | Mensaje de lista vacía | `CAP-27-estado-vacio.png` |
| CAP-28 | Error de conexión | 7.3 | Error y Reintentar | `CAP-28-error-conexion.png` |
| CAP-29 | Validación | 7.3 | Mensaje de campo inválido | `CAP-29-validacion.png` |
| CAP-30 | Operación exitosa | 7.3 | Confirmación de creación | `CAP-30-exito.png` |

### 8.1. Cómo tomar y guardar las capturas

1. Crear la carpeta `docs/capturas/` si no existe.
2. Abrir la app en el celular y navegar a la pantalla indicada.
3. Tomar la captura:
   - **Android:** mantener presionados **Encendido + Volumen abajo** al mismo tiempo.
   - **Alternativa:** usar la captura de pantalla del fabricante o la herramienta de captura de Expo Go.
4. Guardar la imagen con el nombre exacto de la tabla, por ejemplo `CAP-01-registro.png`.
5. Insertar la imagen en el espacio correspondinge de este documento.
6. Verificar que la captura no muestre contraseñas, tokens ni datos personales sensibles.

---

## 9. Conclusiones

- SAID Móvil permite gestionar tareas académicas desde el celular mediante una interfaz táctil clara y conectada a una API REST.
- La separación por capas (pantallas, componentes, servicios, contexto y utilidades) facilita el mantenimiento y las pruebas.
- Expo Go permitió ejecutar y validar la aplicación en un celular Android sin generar un APK en cada cambio.
- EAS Build permitió generar un APK instalable sin configurar Android Studio ni compilar localmente.
- El uso de una API pública con HTTPS y una base de datos en Neon permite que el APK funcione en cualquier red, sin depender del computador de desarrollo.
- La aplicación deja documentadas sus limitaciones actuales, especialmente el mock de notas independientes y el calendario simplificado, para futuras iteraciones.

---

## 10. Anexos

### 10.1. Comandos principales

```powershell
# Ejecutar en desarrollo con Expo Go
cd said-mobile
npm install
npx expo start -c

# Iniciar sesión en EAS
npm run eas:login
npm run eas:whoami

# Cambiar la URL del backend
npm run set:api -- https://said-api-zaq4.onrender.com

# Generar APK (perfil preview)
npm run build:apk

# Generar AAB para Google Play (perfil production)
npm run build:aab
```

### 10.2. Variables de entorno

| Archivo | Variable | Función |
|---|---|---|
| `said-mobile/.env` | `EXPO_PUBLIC_API_URL` | URL de la API que consume la app |
| `SAID_COMPLETO-feature-backend/backend/.env` | `DB_*` o `DATABASE_URL` | Conexión a PostgreSQL |
| `SAID_COMPLETO-feature-backend/backend/.env` | `SECRET_KEY` | Firma de los tokens JWT |

> Los archivos `.env` no deben compartirse ni subirse al repositorio porque contienen credenciales.

### 10.3. Limitaciones conocidas

| Código | Limitación | Estado |
|---|---|---|
| G-1 | Notas independientes sin endpoint `/api/notas`; se usa mock local en memoria | Pendiente de backend |
| G-2 | Calendario simplificado, sin cuadrícula completa del mes | Mejora posterior |
| G-3 | Notificaciones push fuera del alcance de la primera versión | Pendiente |
| G-4 | La pantalla de notificaciones es de solo consulta | Mejora posterior |
| G-5 | El cambio de contraseña no está implementado | Pendiente |

### 10.4. Referencias del proyecto

- `said-mobile/package.json` — dependencias y scripts.
- `said-mobile/app.json` — configuración de Expo y Android.
- `said-mobile/eas.json` — perfiles de compilación APK/AAB.
- `said-mobile/src/navigation/AppNavigator.tsx` — navegación.
- `said-mobile/src/services/http/client.ts` — cliente Axios e interceptores.
- `said-mobile/src/context/AuthContext.tsx` — autenticación y sesión.
- `said-mobile/src/config/env.ts` — URL de la API.
- `DEPLOY.md` — despliegue del backend y generación del APK.
- `docs/Guia_Ejecucion_y_Handoff_SAID_Movil.md` — guía de ejecución paso a paso.

---

**Fin del documento.**
