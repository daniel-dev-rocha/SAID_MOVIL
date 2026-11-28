# Explicación fácil del código — SAID Móvil

Esta guía explica de forma sencilla qué se creó en la carpeta `said-mobile/` y cómo funciona.

## 1. Dónde está el proyecto

- Carpeta de la app móvil: `said-mobile/`
- Documento de análisis/diseño (Etapa 1): `docs/Etapa1_Analisis_Diseno_SAID_Movil.md`
- Extracciones de PDFs: `docs/pdf_extracts/`

## 2. Cómo levantar la app (Expo Go)

1. Abre una terminal en la carpeta del proyecto:
   ```bash
   cd said-mobile
   ```
2. Instala dependencias (si hace falta):
   ```bash
   npm install
   ```
3. Crea tu archivo de entorno:
   - Copia `.env.example` a `.env`
   - Ajusta `EXPO_PUBLIC_API_URL`
   - Android emulador: `http://10.0.2.2:8000`
   - Teléfono físico: `http://IP_DE_TU_PC:8000` (PC y celular en la misma Wi-Fi)
4. Inicia Expo:
   ```bash
   npx expo start
   ```
5. Abre en Android:
   - Presiona `a` para emulador Android, o
   - Escanea el QR con **Expo Go** en tu celular.

> El backend FastAPI debe estar encendido para que login/tareas/categorías funcionen.

## 3. Idea general (muy fácil)

Piensa la app como un restaurante:

- **Pantallas (`screens`)** = el salón donde el usuario ve y toca cosas.
- **Componentes (`components`)** = piezas reutilizables, como botones, tarjetas, mensajes de carga.
- **Hooks/context (`context`, `hooks`)** = la memoria y lógica: qué usuario está logueado, qué datos se están cargando.
- **Servicios (`services`)** = el mesero: va al backend, pide datos y trae respuestas.
- **Cliente HTTP (`services/http/client.ts`)** = el mesero principal con reglas: agrega token y detecta sesión expirada.
- **Tipos (`types`)** = el molde de los datos: cómo luce una Tarea, Usuario, Categoría.
- **Tema (`theme`)** = colores, espacios y tipografía del diseño SAID.

Las pantallas **no deberían hablar directo con `fetch`**. Primero piden al servicio/hook, y el servicio habla con la API. Así el código es más ordenado.

## 4. Estructura de carpetas

```text
said-mobile/
  App.tsx                 # Punto de entrada de la app
  index.ts                # Registro de Expo
  .env.example            # Ejemplo de URL del backend
  src/
    config/
      env.ts              # Lee EXPO_PUBLIC_API_URL
    theme/
      colors.ts           # Colores SAID
      spacing.ts          # Espaciados/radios/tamaño táctil
      typography.ts       # Estilos de texto
      index.ts            # Exporta el tema
    types/
      models.ts           # Tipos TS: Usuario, Tarea, Categoria, etc.
    services/
      http/client.ts      # Axios + token + manejo 401
      tokenStorage.ts     # Guarda token en SecureStore
      authService.ts      # Login, registro, perfil
      taskService.ts      # Tareas, dashboard, calendario, historial
      categoryService.ts  # Categorías CRUD
      notificationService.ts # Notificaciones CRUD
      mocks/notes.mock.ts # Mock de notas independientes (G-1)
    context/
      AuthContext.tsx     # Sesión global: user, login, logout
    components/
      ui/                 # Screen, AppInput, AppButton, estados
      tasks/              # TaskCard
    navigation/
      AppNavigator.tsx    # Login/Register o Drawer+Tabs+Stacks
    screens/
      auth/               # Login y Registro
      home/               # Inicio
      tasks/              # Lista, detalle, formulario
      calendar/           # Calendario (bloque inicial)
      reminders/          # Recordatorios
      notes/              # Notas (mock G-1)
      notifications/      # Notificaciones
      tracking/           # Seguimiento
      profile/            # Perfil
      settings/           # Configuración/categorías
    utils/
      format.ts           # Formato de fecha y etiquetas
```

## 5. Archivos importantes explicados

### `App.tsx`
Es la puerta de entrada. Hace dos cosas:
1. Muestra la barra de estado clara (`StatusBar`).
2. Envuelve la app con `AuthProvider` para que toda la app sepa si hay usuario logueado.
3. Renderiza `AppNavigator`.

### `src/config/env.ts`
Guarda la URL del backend. Usa `EXPO_PUBLIC_API_URL` si existe. Si no, usa un valor por defecto:
- Android emulador: `10.0.2.2`
- iOS/web/local: `localhost`

Esto evita escribir la URL en cada pantalla.

### `src/theme/*`
Aquí están los “colores y medidas oficiales” del diseño. Si mañana cambias un azul, lo cambias en un solo lugar y se actualiza en toda la app.

### `src/types/models.ts`
Define la forma de los datos que vienen del backend. Ejemplo: una `Tarea` tiene `id_tarea`, `titulo`, `prioridad`, `estado`, etc. Esto ayuda a TypeScript a avisar errores antes de ejecutar.

### `src/services/http/client.ts`
Crea el cliente Axios. Es muy importante porque:
- Pone la `baseURL`.
- Agrega `Authorization: Bearer <token>` cuando hay sesión.
- Si el backend responde `401`, avisa para cerrar sesión.

### `src/services/tokenStorage.ts`
Guarda el token en `expo-secure-store`. Es más seguro que guardarlo en texto plano.

### `src/services/authService.ts`
Habla con los endpoints de autenticación:
- `POST /api/auth/login`
- `POST /api/auth/registro`
- `GET /api/auth/perfil`
- `PUT /api/auth/perfil`

### `src/services/taskService.ts`
Habla con tareas y módulos relacionados:
- listar/crear/editar/eliminar tareas
- cambiar estado
- dashboard
- calendario
- próximos a vencer
- historial

### `src/services/categoryService.ts` y `notificationService.ts`
Encapsulan categorías y notificaciones. Las pantallas no deben saber detalles HTTP.

### `src/services/mocks/notes.mock.ts`
Es un **mock** (datos falsos locales) para la pantalla Notas, porque el backend actual no tiene notas independientes (brecha G-1). Está separado para que luego se reemplace por una API real sin rehacer toda la pantalla.

### `src/context/AuthContext.tsx`
Es la memoria global de sesión. Guarda:
- `user`: usuario actual
- `loading`: si está revisando sesión
- `login`, `register`, `logout`, `refreshProfile`

Al abrir la app revisa si hay token guardado. Si hay token, intenta cargar el perfil.

### `src/navigation/AppNavigator.tsx`
Decide qué mostrar:
- Si **no hay usuario**: muestra Login/Registro.
- Si **hay usuario**: muestra Drawer + Tabs.
- También define rutas de detalle/formulario de tarea.

### `src/components/ui/*`
Componentes reutilizables:
- `Screen`: fondo y padding común.
- `AppInput`: input con estilo SAID.
- `AppButton`: botón principal.
- `StateBlock`: mensajes de cargando/error/vacío.

### `src/components/tasks/TaskCard.tsx`
Muestra una tarea como tarjeta: prioridad, categoría, título, fecha y botón circular para completar.

## 6. Cómo fluye la app

### Flujo de login
1. Usuario escribe correo y contraseña en `LoginScreen`.
2. `LoginScreen` llama `useAuth().login(...)`.
3. `AuthContext` usa `authService.login(...)`.
4. Se guarda token en SecureStore.
5. `client.ts` ya puede enviar token en futuras peticiones.
6. Como ya hay `user`, `AppNavigator` muestra la app principal.

### Flujo de tareas
1. `TasksScreen` se abre.
2. Llama `taskService.list()`.
3. El servicio usa `api` (Axios).
4. La pantalla recibe tareas y las muestra con `TaskCard`.
5. Al tocar completar, llama `taskService.changeStatus(...)`.
6. Luego recarga la lista.

## 7. Qué ya está implementado (bloque inicial Etapa 2)

- Proyecto Expo + TypeScript creado en `said-mobile/`.
- Dependencias base: React Navigation, gesture handler, reanimated, safe area, screens, secure store, async storage, datetimepicker, axios.
- Tema base SAID.
- Cliente HTTP con token y manejo 401.
- AuthContext con persistencia de sesión.
- Navegación inicial auth/app.
- Pantallas iniciales: Login, Registro, Inicio, Tareas, Detalle tarea, Formulario tarea, Calendario (simple), Recordatorios, Notas (mock G-1), Notificaciones, Seguimiento, Perfil, Configuración.
- Categorías conectadas a API.
- Typecheck con `tsc --noEmit` sin errores.

## 8. Qué falta para acercarlo más al Figma

Este es un **primer bloque funcional**. Faltan mejoras visuales y de comportamiento:

- Hacer la UI más fiel pixel a pixel al Figma (espaciados, iconos, tipografía exacta).
- Calendario con cuadrícula real mensual, marcadores y leyenda corregida (A-01, A-02).
- Drawer con estilo exacto del diseño.
- Formulario de tarea con selector de fecha nativo y mejor UX.
- Crear/editar notificaciones desde app (API-19..21), si se aprueba.
- Perfil con edición real y opciones según decisión.
- Notas independientes: hoy mock G-1; luego reemplazar por backend.
- Estados vacíos/carga/error más pulidos y consistentes en todas las pantallas.
- Pruebas en Android con backend real.

## 9. Brechas y decisiones a tener presentes

- **G-1 Notas independientes**: no hay endpoint backend. Se usa mock en `services/mocks/notes.mock.ts`.
- **G-2 Cambiar contraseña**: no hay endpoint. Dejar “Próximamente” salvo decisión.
- **G-3 Tema/Notificaciones en Perfil**: tema local; notificaciones navegan a pantalla API.
- **G-4 Push**: fuera de V1.
- **A-01**: unificar prioridad del calendario con el resto.
- **A-02**: no copiar cuadrícula del dibujo; calcularla real.

## 10. Comandos útiles

```bash
cd said-mobile
npm install
npx expo start
npx expo start --android
npx tsc --noEmit
```

## 11. Si algo falla

- **No conecta al backend en emulador Android**: usa `http://10.0.2.2:8000`.
- **No conecta en celular físico**: usa la IP local de tu PC y misma Wi-Fi.
- **401 / sesión expirada**: vuelve a iniciar sesión.
- **Pantallas sin datos**: revisa que el backend esté corriendo y que `EXPO_PUBLIC_API_URL` esté bien.
- **Cambios en babel config**: reinicia Expo con `npx expo start -c`.
