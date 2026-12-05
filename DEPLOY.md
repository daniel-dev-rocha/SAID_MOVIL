# 🚀 Desplegar SAID para que funcione en cualquier lado

Esta guía publica el **backend** en internet con HTTPS (Render) y la **base de
datos** en Neon. Al final, el APK funcionará en cualquier celular con datos o
Wi-Fi, sin depender de tu PC.

```
Celular / APK  ──HTTPS──▶  Render (FastAPI)  ──SSL──▶  Neon (PostgreSQL)
```

Costo: **$0** (planes gratuitos). La única desventaja del plan gratis de Render
es que el servicio se "duerme" tras 15 minutos sin uso y tarda ~1 minuto en
despertar la primera vez.

---

## Paso 0 · Subir los cambios a GitHub

Render despliega desde GitHub, así que primero haz commit y push de todo:

```powershell
cd C:\Users\Janus\Desktop\SAID_MOVIL
git add -A
git commit -m "feat: preparar backend y app para despliegue publico"
git push origin main
```

> El archivo `render.yaml` de la raíz es el que le dice a Render cómo construir
> la API. Sin el push, Render no lo verá.

---

## Paso 1 · Crear la base de datos en Neon (5 min)

1. Entra a <https://console.neon.tech> y crea una cuenta (GitHub o correo).
2. Crea un **proyecto**:
   - Nombre: `said`
   - Región: la más cercana, por ejemplo **US West (Oregon)** para que quede
     cerca de Render.
3. Copia la **cadena de conexión** (botón *Connect*). Usa la **Direct
   connection**, no la *Pooled*. Debe verse así:

   ```
   postgresql://usuario:clave@ep-xxxx.us-west-2.aws.neon.tech/neondb?sslmode=require
   ```

4. Carga las tablas y los datos de prueba. En tu PC (ya tienes `psql`
   instalado) ejecuta desde la raíz del proyecto:

   ```powershell
   cd C:\Users\Janus\Desktop\SAID_MOVIL
   psql "postgresql://usuario:clave@ep-xxxx.us-west-2.aws.neon.tech/neondb?sslmode=require" -f "SAID_COMPLETO-feature-backend\database\said_db.sql"
   ```

   Debe terminar sin errores. Verifica:

   ```powershell
   psql "postgresql://usuario:clave@ep-xxxx.us-west-2.aws.neon.tech/neondb?sslmode=require" -c "SELECT count(*) FROM usuario;"
   ```

   > Si tu contraseña tiene caracteres especiales (`@`, `#`, `/`, `:`), Neon
   > te da la URL ya codificada; usa esa.

---

## Paso 2 · Publicar la API en Render (10 min)

1. Entra a <https://dashboard.render.com> y crea una cuenta con **GitHub**.
2. Clic en **New +** → **Blueprint**.
3. Conecta el repositorio **`daniel-dev-rocha/SAID_MOVIL`** y selecciona la
   rama `main`. Render detectará `render.yaml` automáticamente.
4. Te pedirá el valor de **`DATABASE_URL`**: pega la cadena de conexión de Neon
   del Paso 1. Los demás valores (`SECRET_KEY`, `FRONTEND_ORIGINS`) se
   configuran solos.
5. Clic en **Apply** y espera el primer deploy (3–5 min).
6. Cuando diga **Live**, copia la URL del servicio, por ejemplo:

   ```
   https://said-api-abcd.onrender.com
   ```

7. Verifica en el navegador o en PowerShell:

   ```powershell
   Invoke-RestMethod https://said-api-abcd.onrender.com/api/salud
   # Debe devolver: status
   #                ------
   #                ok
   ```

   También puedes abrir `https://said-api-abcd.onrender.com/docs` para probar
   el registro desde Swagger.

> ⚠️ La primera petición después de un rato sin uso puede tardar ~1 minuto
> porque el servicio gratis se despierta. Es normal.

---

## Paso 3 · Apuntar la app a la nueva URL y compilar el APK

Desde `said-mobile`:

```powershell
cd C:\Users\Janus\Desktop\SAID_MOVIL\said-mobile

# Actualiza .env y eas.json de una sola vez
npm run set:api -- https://said-api-abcd.onrender.com

# Genera el APK (requiere estar logueado en Expo: npm run eas:login)
npm run build:apk
```

El APK que descargues ya funcionará en cualquier red. Compártelo e instálalo
donde quieras.

> Cada vez que cambies la URL del backend debes volver a compilar el APK,
> porque la URL queda incrustada en el binario.

---

## Paso 4 · Recomendado: evitar que Render se duerma

Opcional pero muy útil para demos. Crea un monitor gratuito en
<https://cron-job.org> que haga `GET` a
`https://said-api-abcd.onrender.com/api/salud` **cada 10 minutos**.
Así el backend siempre está despierto y la app responde rápido.

> El plan gratis de Render da 750 horas al mes y un mes tiene ~730, así que
> mantener un solo servicio despierto 24/7 entra en el límite.

---

## Resumen de archivos que hacen esto posible

| Archivo | Para qué sirve |
|---|---|
| `render.yaml` | Define el servicio web de Render (Python, plan free, comando de arranque) |
| `backend/app/core/config.py` | Lee `DATABASE_URL` (Neon/Render/Railway) o las variables `DB_*` locales |
| `backend/app/core/database.py` | Pool de conexiones, reconexión si la base suspendió la conexión |
| `backend/requirements.txt` | Incluye `psycopg2-binary`, el driver de PostgreSQL |
| `said-mobile/scripts/set-api-url.mjs` | Actualiza `.env` y `eas.json` con la URL pública |
| `said-mobile/eas.json` | Perfil `preview` → APK; `production` → AAB para Play Store |

---

## Problemas frecuentes

| Síntoma | Causa / solución |
|---|---|
| Render muestra *"Application failed to respond"* | Revisa los **Logs** del servicio en Render. Suele ser `DATABASE_URL` mal copiada. |
| Error `could not translate host name` | La URL de Neon está incompleta o tiene un salto de línea. |
| Error de SSL al conectar | Asegúrate de que la URL termine en `?sslmode=require`. |
| La app dice "No se pudo conectar con el servidor" | Prueba `/api/salud` en el navegador. Si ahí funciona, vuelve a compilar el APK con la URL correcta. |
| El primer login tarda mucho | Render estaba dormido; espera ~1 min o configura cron-job.org. |
| `psql: error: connection ... SSL` | Usa la cadena **directa** de Neon (no la *pooled*) y mantén `sslmode=require`. |

---

## Alternativa: Render Postgres

Si prefieres no usar Neon, Render también ofrece Postgres gratis, pero **la
base de datos gratuita caduca a los 30 días**. Para un proyecto que debe
seguir funcionando, Neon es la mejor opción gratuita.

## Alternativa: Railway / Fly.io / Koyeb

El backend ya es portable: cualquier servicio que ejecute
`uvicorn main:app --host 0.0.0.0 --port $PORT` con la variable `DATABASE_URL`
funciona sin cambios.
