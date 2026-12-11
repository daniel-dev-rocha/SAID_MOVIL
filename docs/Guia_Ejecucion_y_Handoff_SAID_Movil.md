# Guía de ejecución y handoff — SAID Móvil

Este documento explica **paso a paso** cómo ejecutar el proyecto en otro equipo, qué se debe **cambiar**, qué se debe **dejar igual**, dónde va la **configuración de la base de datos** y, al final, incluye un **prompt para otra IA** con el contexto de lo trabajado.

---

## 1. Resumen del proyecto

SAID tiene 3 partes:

| Parte | Ubicación | Tecnología | Para qué sirve |
|---|---|---|---|
| **Base de datos** | `SAID_COMPLETO-feature-backend/database/said_db.sql` | PostgreSQL | Guarda usuarios, categorías, tareas, notas, notificaciones e historial |
| **Backend / API** | `SAID_COMPLETO-feature-backend/backend/` | FastAPI + Python + psycopg2 | Expone endpoints REST en `http://localhost:8000` |
| **App móvil** | `said-mobile/` | React Native + Expo + TypeScript | Interfaz móvil que consume la API |

> La app móvil **necesita** que el backend y la base de datos estén corriendo para funciones reales (login, registro, tareas, categorías, notificaciones, historial).

---

## 2. Requisitos en el otro equipo

Instalar antes de empezar:

- **Git** (opcional, para clonar).
- **PostgreSQL 13+** (incluye `psql` y opcionalmente pgAdmin).
- **Python 3.11+**.
- **Node.js 18+** (recomendado LTS reciente; el proyecto se probó con Node 24).
- **npm** (viene con Node).
- **Expo Go** en el celular físico (si se va a probar en dispositivo), o emulador Android / Android Studio.
- Conexión Wi-Fi compartida entre PC y celular si se usa Expo Go físico.

---

## 3. Estructura esperada

```text
SAID_MOVIL/
├── docs/
│   ├── Etapa1_Analisis_Diseno_SAID_Movil.md
│   ├── Etapa1_CRUD_Tareas_SAID_Movil.md
│   ├── Explicacion_Codigo_SAID_Movil.md
│   └── Guia_Ejecucion_y_Handoff_SAID_Movil.md   # este documento
├── said-mobile/                                  # App Expo
│   ├── .env.example
│   ├── package.json
│   └── src/
└── SAID_COMPLETO-feature-backend/                # Backend + DB
    ├── database/
    │   ├── said_db.sql
    │   └── consultas_verificacion.sql
    └── backend/
        ├── .env.example
        ├── requirements.txt
        ├── main.py
        └── app/
```

Si el otro equipo recibe solo el ZIP `SAID_COMPLETO-feature-backend.zip`, debe descomprimirlo. La carpeta `said-mobile` es la app móvil creada en este trabajo.

---

## 4. Paso a paso — Base de datos (PostgreSQL)

### 4.1 Crear la base de datos

Abrir una terminal con acceso a PostgreSQL:

```bash
psql -U postgres -c "CREATE DATABASE said;"
```

> Si la BD ya existe, omitir este paso. El nombre `said` es recomendado; si usas otro, debe coincidir con `DB_NAME` en el `.env` del backend.

### 4.2 Ejecutar el script SQL

Desde la raíz del proyecto (ajusta la ruta según tu equipo):

```bash
psql -U postgres -d said -f "SAID_COMPLETO-feature-backend/database/said_db.sql"
```

En Windows con ruta completa, por ejemplo:

```bash
psql -U postgres -d said -f "C:\ruta\al\proyecto\SAID_COMPLETO-feature-backend\database\said_db.sql"
```

### 4.3 Verificar

```bash
psql -U postgres -d said -c "\dt"
```

Deberías ver tablas como `usuario`, `tipo_tarea`, `tareas`, `notas`, `notificaciones`, `historial`.

### 4.4 Nota importante sobre datos seed

El script inserta usuarios de prueba, pero sus contraseñas hash son ficticias/no usables para login real. **Para probar la app, crea un usuario nuevo** desde:

- La pantalla de Registro de la app móvil, o
- `POST /api/auth/registro` en `http://localhost:8000/docs`.

---

## 5. Paso a paso — Backend (FastAPI)

### 5.1 Entrar a la carpeta backend

```bash
cd SAID_COMPLETO-feature-backend/backend
```

### 5.2 Crear y activar entorno virtual

**Windows CMD:**
```bat
python -m venv venv
venv\Scripts\activate
```

**Windows PowerShell:**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**Git Bash / bash:**
```bash
python -m venv venv
source venv/Scripts/activate
```

> Recomendación: crear el `venv` **dentro de** `SAID_COMPLETO-feature-backend/backend/`. Si se copia un `venv` desde otro equipo, puede fallar por rutas internas; en ese caso borrarlo y recrearlo.

### 5.3 Instalar dependencias

```bash
pip install -r requirements.txt
```

### 5.4 Crear el archivo `.env` del backend

Copiar el ejemplo:

```bash
# Windows
copy .env.example .env

# bash
cp .env.example .env
```

Luego editar `.env`. **Aquí va la configuración de la base de datos**:

```env
# --- Base de datos PostgreSQL ---
DB_HOST=localhost
DB_PORT=5432
DB_NAME=said
DB_USER=postgres
DB_PASSWORD=TU_PASSWORD_DE_POSTGRES

# --- Seguridad ---
# Genera una clave propia, por ejemplo:
# python -c "import secrets; print(secrets.token_hex(32))"
SECRET_KEY=cambia-esta-clave-por-una-generada-tuya
ACCESS_TOKEN_EXPIRE_MINUTES=480

# --- CORS: URL(s) del frontend, separadas por coma ---
FRONTEND_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

#### Dónde va la configuración de la base de datos

| Qué configurar | Archivo | Variables | Ejemplo |
|---|---|---|---|
| Conexión PostgreSQL | `SAID_COMPLETO-feature-backend/backend/.env` | `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | `DB_HOST=localhost`, `DB_PORT=5432`, `DB_NAME=said`, `DB_USER=postgres`, `DB_PASSWORD=1234` |
| Lectura en código | `SAID_COMPLETO-feature-backend/backend/app/core/config.py` | Lee `.env` con Pydantic Settings | No tocar salvo necesidad; usa valores del `.env` |
| Script SQL | `SAID_COMPLETO-feature-backend/database/said_db.sql` | Crea tablas/tipos/seed | Ejecutarlo en la BD indicada por `DB_NAME` |

> **Importante:** `DB_NAME` en `.env` debe ser el mismo nombre de la base de datos donde ejecutaste `said_db.sql`. Ejemplo: si creaste `said`, pon `DB_NAME=said`.

### 5.5 Levantar el backend

**Uso local en PC/emulador:**
```bash
uvicorn main:app --reload
```

**Uso con celular físico en la misma Wi-Fi:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 5.6 Verificar

- API: `http://localhost:8000`
- Swagger: `http://localhost:8000/docs`
- Salud: `http://localhost:8000/api/salud` → debe responder `{"status":"ok"}`

---

## 6. Paso a paso — App móvil (Expo)

### 6.1 Entrar a la carpeta móvil

```bash
cd said-mobile
```

### 6.2 Instalar dependencias

```bash
npm install
```

Si PowerShell bloquea scripts npm:
```powershell
cmd /c "npm install"
```

### 6.3 Crear el `.env` de la app móvil

```bash
# Windows
copy .env.example .env

# bash
cp .env.example .env
```

Editar `said-mobile/.env`:

**Opción A — Emulador Android en el mismo PC:**
```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:8000
```

**Opción B — Celular físico con Expo Go (misma Wi-Fi):**
```env
EXPO_PUBLIC_API_URL=http://IP_DE_TU_PC:8000
```

Ejemplo:
```env
EXPO_PUBLIC_API_URL=http://192.168.1.20:8000
```

Para saber la IP del PC:
- Windows: `ipconfig` → buscar “Dirección IPv4”.
- Mac/Linux: `ifconfig` o `ip a`.

### 6.4 Iniciar Expo

```bash
npx expo start -c
```

`-c` limpia caché; es útil cuando cambias `.env` o hay problemas de bundler.

### 6.5 Abrir la app

- **Emulador Android**: presiona `a` en la terminal de Expo.
- **Celular físico**: abre Expo Go y escanea el QR. Celular y PC deben estar en la misma red Wi-Fi.

---

## 7. Qué cambiar y qué dejar igual

## 7.1 Cambiar en cada equipo

| Ítem | Archivo | Qué cambiar | Ejemplo |
|---|---|---|---|
| Credenciales PostgreSQL | `backend/.env` | `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, `DB_NAME` según el equipo | `DB_PASSWORD=mi_clave_local` |
| Clave JWT | `backend/.env` | `SECRET_KEY` por una clave segura propia | `python -c "import secrets; print(secrets.token_hex(32))"` |
| URL API en móvil | `said-mobile/.env` | `EXPO_PUBLIC_API_URL` según emulador o IP local | `http://10.0.2.2:8000` o `http://192.168.x.x:8000` |
| IP local | PC/red | Usar IP actual del equipo cuando se prueba en celular físico | `192.168.40.14` cambia por equipo/red |
| Firewall | Windows Firewall | Permitir puerto 8000/red privada si celular físico no conecta | Permitir `python.exe` o puerto 8000 |
| venv | `backend/venv` | Recrearlo en el equipo destino | `python -m venv venv` |

## 7.2 Dejar igual (a menos que se decida cambiar)

| Ítem | Archivo/Ubicación | Por qué dejarlo |
|---|---|---|
| Script SQL | `database/said_db.sql` | Define el esquema esperado por el backend |
| Rutas API | `backend/app/routers/*` | La app móvil ya consume estas rutas |
| Modelos/tipos | `said-mobile/src/types/models.ts` | Alineados al contrato actual |
| Servicios HTTP | `said-mobile/src/services/*` | Encapsulan las llamadas a la API |
| Estructura por capas | `said-mobile/src/*` | Mantiene separación UI/servicios/contexto |
| `babel.config.js` | `said-mobile/babel.config.js` | Necesario para Expo + Reanimated |
| `app.json` plugins | `said-mobile/app.json` | Incluye secure-store y datetimepicker |
| Puerto backend | `8000` | Ya asumido por `.env.example` y docs; se puede cambiar, pero hay que actualizar móvil |

## 7.3 No subir/compartir como secreto

- `backend/.env` (contiene password DB y SECRET_KEY).
- `said-mobile/.env` (puede variar por equipo).
- `node_modules/`, `venv/`, `__pycache__/`, `.expo/`.

Se pueden compartir: `.env.example`, código fuente, scripts SQL, docs.

---

## 8. Ejemplo completo de configuración

## 8.1 Base de datos

Crear BD:
```sql
CREATE DATABASE said;
```

Ejecutar script:
```bash
psql -U postgres -d said -f SAID_COMPLETO-feature-backend/database/said_db.sql
```

## 8.2 Backend `.env`

Archivo: `SAID_COMPLETO-feature-backend/backend/.env`

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=said
DB_USER=postgres
DB_PASSWORD=1234

SECRET_KEY=pon_aqui_una_clave_larga_generada
ACCESS_TOKEN_EXPIRE_MINUTES=480

FRONTEND_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

## 8.3 Móvil `.env`

Archivo: `said-mobile/.env`

```env
# Emulador Android
EXPO_PUBLIC_API_URL=http://10.0.2.2:8000

# Celular físico (comentar la de arriba y usar esta)
# EXPO_PUBLIC_API_URL=http://192.168.1.20:8000
```

---

## 9. Problemas comunes y solución

| Problema | Causa probable | Solución |
|---|---|---|
| `Network Error` al registrar/login | URL API incorrecta o backend inaccesible | Revisar `said-mobile/.env`; usar `10.0.2.2` en emulador o IP local en físico; reiniciar Expo con `npx expo start -c` |
| Celular físico no conecta | Backend en localhost o firewall | Levantar backend con `--host 0.0.0.0 --port 8000`; permitir puerto 8000 en firewall; misma Wi-Fi |
| `401` o sesión expirada | Token inválido/vencido | Volver a iniciar sesión |
| Error al activar venv movido | venv copiado de otro equipo | Borrar `venv` y recrearlo con `python -m venv venv` + `pip install -r requirements.txt` |
| No aparecen datos | BD vacía, backend no corre, `.env` mal | Verificar `/docs`, `/api/salud`, credenciales DB, script SQL ejecutado |
| Metro/Expo falla | Caché o dependencia faltante | `rm -rf node_modules .expo && npm install && npx expo start -c` |
| `npm` bloqueado en PowerShell | ExecutionPolicy | Usar `cmd /c "npm install"` o CMD/Git Bash |
| Login con usuarios seed no funciona | Hash ficticio en seed | Registrar usuario nuevo |
| Se negó el permiso de firewall a Python | Windows creó una regla de bloqueo y el celular no alcanza la API | Ver **9.1** y volver a permitir `python.exe` / puerto 8000 |
| `Permission denied` al crear `venv` o al instalar | Antivirus, “Acceso controlado a carpetas” o política del equipo | Ver **9.2** (exclusión de carpeta y permiso a Python) |

---

## 9.1 Si se negaron permisos a Python (firewall de Windows)

Síntoma típico: en el PC `http://localhost:8000/docs` abre, pero el celular o el emulador muestran `Network Error` y la app no pasa del login.

1. **Confirmar que el backend escucha en todas las interfaces** (no solo en `127.0.0.1`):
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
2. **Probar desde el celular** (misma Wi-Fi), en el navegador del teléfono:
   `http://IP_DEL_PC:8000/api/salud`
   - Si responde `{"status":"ok"}` → el problema es la app (URL mal escrita o caché de Expo).
   - Si no responde → firewall o red.
3. **Volver a permitir Python** (requiere administrador). En PowerShell como Administrador:
   ```powershell
   # Ver reglas de bloqueo existentes para Python
   Get-NetFirewallRule -DisplayName "*python*" | Select DisplayName, Direction, Action, Enabled

   # Eliminar una regla de bloqueo creada al negar el aviso
   Get-NetFirewallRule -DisplayName "*python*" | Where-Object Action -eq "Block" | Remove-NetFirewallRule

   # Crear una regla explícita para el puerto 8000 en red privada
   New-NetFirewallRule -DisplayName "SAID API 8000" -Direction Inbound -Protocol TCP -LocalPort 8000 -Action Allow -Profile Private
   ```
4. **Alternativa gráfica:** Seguridad de Windows → Firewall y protección de red → Permitir una aplicación a través del firewall → Cambiar configuración → marcar `python.exe` en **Privada** (y, si aplica, Pública).
5. **Verificar el perfil de red:** la Wi-Fi debe ser **Privada**, no Pública. Si es Pública, Windows aplica reglas más estrictas.
6. **Reiniciar el backend** y repetir la prueba desde el celular.

> Si el equipo es corporativo y no permiten abrir el puerto, usa un hotspot del celular (PC y celular en la misma red) o expón la API por HTTPS (Render + Neon), que es la vía usada por el APK.

## 9.2 Si Windows/antivirus niega escribir el `venv`

Síntoma: `Permission denied`, `Access is denied` o el antivirus elimina archivos al ejecutar `python -m venv venv`.

1. **No copies el `venv` de otro equipo**: bórralo y recréalo.
   ```bash
   rmdir /s /q venv
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```
2. **Acceso controlado a carpetas** (Seguridad de Windows → Protección contra virus y amenazas → Protección contra ransomware → Administrar → Acceso controlado a carpetas):
   - Agrega una exclusión para la carpeta del proyecto, o
   - Permite `python.exe` y `pip.exe`.
3. **Antivirus de terceros:** agrega la carpeta del proyecto como exclusión y vuelve a crear el `venv`.
4. **Política de ejecución de PowerShell** (si bloquea `Activate.ps1`):
   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\venv\Scripts\Activate.ps1
   ```
5. Si el equipo impide crear entornos virtuales por política, usa una instalación de Python en el perfil del usuario (no en `C:\Program Files`) o ejecuta el backend en otro equipo/contenedor.

---

## 10. Checklist rápido para otro equipo

- [ ] PostgreSQL instalado y corriendo.
- [ ] BD `said` creada.
- [ ] Script `said_db.sql` ejecutado.
- [ ] `backend/.env` creado con credenciales correctas.
- [ ] `venv` **creado en ese equipo** (no copiado) y dependencias instaladas.
- [ ] Firewall permite `python.exe` o el puerto 8000 en red privada (ver 9.1).
- [ ] Backend corriendo en `:8000` y `/docs` abre.
- [ ] `said-mobile/.env` con URL correcta.
- [ ] `npm install` ejecutado.
- [ ] Expo iniciado con `npx expo start -c`.
- [ ] Usuario registrado desde app o Swagger.

---

## 11. Prompt para otra IA (handoff completo)

Copia y pega el siguiente bloque en otra IA para continuar el proyecto:

```text
Actúa como desarrollador senior de React Native + Expo + TypeScript y FastAPI/PostgreSQL. Vas a continuar el proyecto SAID (Sistema de Aprendizaje Interactivo Digital) en una carpeta local que ya contiene el código.

## Contexto del proyecto
- Workspace: SAID_MOVIL (o la carpeta equivalente en el nuevo equipo).
- App móvil: `said-mobile/` (Expo + React Native + TypeScript).
- Backend: `SAID_COMPLETO-feature-backend/backend/` (FastAPI + psycopg2).
- Base de datos: PostgreSQL, script `SAID_COMPLETO-feature-backend/database/said_db.sql`.
- Docs existentes:
  - `docs/Etapa1_Analisis_Diseno_SAID_Movil.md`
  - `docs/Etapa1_CRUD_Tareas_SAID_Movil.md`
  - `docs/Explicacion_Codigo_SAID_Movil.md`
  - `docs/Guia_Ejecucion_y_Handoff_SAID_Movil.md`

## Lo que ya se hizo
1. Se analizó el alcance de SAID móvil (Etapa 1) y se generó documentación de análisis/diseño.
2. Se creó el proyecto Expo en `said-mobile/` con TypeScript y estructura por capas: `src/config, theme, types, services, context, components, navigation, screens, utils`.
3. Se configuró cliente Axios con `EXPO_PUBLIC_API_URL`, token Bearer y manejo 401; token en SecureStore.
4. Se implementó AuthContext (login, register, logout, refreshProfile, bootstrap de sesión).
5. Se implementó navegación base: AuthStack (Login/Register) y App con Drawer/Tabs + stack para detalle/formulario de tarea.
6. Se corrigieron problemas de entorno:
   - `.env` móvil mal formado fue limpiado.
   - error Metro `Cannot read properties of undefined (reading 'transformFile')` se mitigó instalando `babel-preset-expo` y reiniciando con caché limpia.
   - botón de registro se mejoró con estado loading/disabled y mensajes de error reales del backend.
7. Se implementó/mejoró CRUD de tareas en móvil:
   - `TasksScreen`: lista, búsqueda, filtros por estado, pull-to-refresh, loading/error/empty, crear, abrir detalle, completar/reabrir optimista.
   - `TaskDetailScreen`: detalle, badges prioridad/estado/vencida, fecha legible, notas listar/agregar, marcar completada/pendiente, editar, eliminar con ConfirmDialog, manejo 404/error.
   - `TaskFormScreen`: crear/editar, título/descr con contadores, fecha/hora con DateTimePicker nativo, prioridad chips, categoría modal + crear categoría con paleta, estado solo en edición, validación, guardando/disabled.
   - Componentes/utilidades: `TaskCard`, `TaskBadges`, `ConfirmDialog`, `Screen` con refreshControl, `formatDateTime/isOverdue/estadoLabel`.
8. `npx tsc --noEmit` pasó en `said-mobile`.

## Cómo debe funcionar la app
### Autenticación
- El usuario puede registrarse e iniciar sesión contra el backend FastAPI.
- El token JWT se guarda en SecureStore y se envía en `Authorization: Bearer <token>`.
- Si la API responde 401, la app debe cerrar sesión y volver a Login.

### Tareas (núcleo)
- Listar tareas del usuario con búsqueda y filtros por estado.
- Crear tarea con: título (obligatorio, máx 150), descripción (opcional, máx 500), fecha/hora vencimiento (obligatoria), prioridad (alta/media/baja, default media), categoría (obligatoria).
- Editar tarea existente (incluye estado en edición).
- Ver detalle con categoría, prioridad, estado, vencida, descripción, fecha, notas.
- Cambiar estado rápido desde lista y detalle. Actualización optimista con reversión si falla.
- Eliminar tarea con confirmación.
- Agregar notas de tarea (1–500 chars).
- Mostrar estados de carga, vacío, error y éxito.

### Reglas importantes
- “Vencida” se calcula en el dispositivo: fecha vencida y estado != terminada. No viene del backend.
- No hacer fetch directo en pantallas; usar servicios/hooks.
- No inventar endpoints. Si falta backend, marcar como BRECHA y usar mock etiquetado.
- Preservar nombres de campos del backend en tipos/servicios; en UI mostrar etiquetas en español.

## Endpoints backend ya usados/disponibles
- Auth: `POST /api/auth/registro`, `POST /api/auth/login`, `GET/PUT /api/auth/perfil`
- Tareas: `GET/POST /api/tareas`, `GET/PUT/DELETE /api/tareas/{id}`, `PATCH /api/tareas/{id}/estado`, `GET /api/tareas/calendario`, `GET /api/tareas/dashboard/resumen`, `GET /api/tareas/recordatorios/proximos`
- Notas de tarea: `GET/POST /api/tareas/{id}/notas`, `DELETE /api/tareas/{id}/notas/{id_nota}`
- Categorías: `GET/POST/PUT/DELETE /api/categorias`
- Notificaciones: `GET/POST/PUT/DELETE /api/notificaciones`
- Historial: `GET /api/historial`, `GET /api/historial/tarea/{id}`

## Brechas conocidas
- G-1: Notas independientes (pantalla Notas) no tienen backend; usar mock local etiquetado hasta crear `/api/notas`.
- G-2: Cambiar contraseña sin endpoint; dejar “Próximamente”.
- G-3: Preferencias tema/notificaciones sin backend completo.
- G-4: Push notifications fuera de V1.

## Configuración para ejecutar
### Backend
- DB en PostgreSQL, script: `SAID_COMPLETO-feature-backend/database/said_db.sql`.
- Configurar `SAID_COMPLETO-feature-backend/backend/.env` con `DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, SECRET_KEY`.
- Ejecutar: `uvicorn main:app --reload --host 0.0.0.0 --port 8000` (usar 0.0.0.0 para celular físico).

### Móvil
- `said-mobile/.env`: `EXPO_PUBLIC_API_URL=http://10.0.2.2:8000` (emulador Android) o `http://IP_PC:8000` (celular físico).
- Ejecutar: `npm install` y `npx expo start -c`.

## Tareas pendientes sugeridas
1. Mejorar fidelidad visual al Figma (tokens exactos, iconos, drawer, header).
2. Agregar confirmación “descartar cambios” en TaskForm.
3. Reemplazar Alerts de éxito por Toast/Snackbar no bloqueante.
4. Agregar filtros por prioridad/categoría y ordenamiento.
5. Completar módulos Recordatorios/Notificaciones/Seguimiento/Perfil/Configuración según diseño.
6. Pruebas manuales en Android con backend real y checklist de CRUD.
7. No modificar backend/DB salvo brechas explícitas y documentadas.
```
