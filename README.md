# Los Girasoles

Aplicación web para gestionar las reservas de una vivienda turística
familiar: calendario visual, reservas, gastos y balance. Incluye un home
público con video y contacto por WhatsApp para quienes quieren alquilar,
y el panel privado de gestión. Desplegada en Vercel con PostgreSQL.

## Requisitos

- Node.js LTS 24 (ver `.nvmrc`) y npm 10 o superior.
- Una base PostgreSQL (Vercel Postgres en producción; Docker local para
  desarrollo, ver abajo).
- `engines` en `package.json` exige Node >= 20.9 y npm >= 10.

## Configuración local

1. Levantar Postgres local (una vez):
   ```bash
   docker run -d --name reservas-pg --restart unless-stopped \
     -e POSTGRES_USER=reservas -e POSTGRES_PASSWORD=reservas \
     -e POSTGRES_DB=reservas -p 5433:5432 postgres:16
   docker exec reservas-pg psql -U reservas -d postgres \
     -c "CREATE DATABASE reservas_test"
   ```
2. Copiar `.env.example` a `.env` (ya ignorado por Git).
3. Instalar y migrar:
   ```bash
   npm ci
   npx prisma migrate deploy
   npm run dev        # http://localhost:3000, login inicial
   ```

## Comandos

```bash
npm run dev
npm run lint
npm run typecheck
npm run test:run    # unitarios + integración (usan TEST_DATABASE_URL)
npm run test:e2e    # smoke Playwright (requiere `npm run build` antes)
npm run build
```

## Deploy en Vercel

1. Crear el proyecto en Vercel vinculado a este repo (auto-deploy por push
   a `main`). El `buildCommand` ya corre `prisma migrate deploy && next build`
   (ver `vercel.json`).
2. Crear la base **gratis en Neon** (https://neon.tech, es el mismo motor
   que usa Vercel Postgres; plan gratuito sin tarjeta, de sobra para uso
   familiar): entrar con GitHub → **New Project** → ponerle nombre.
   En el dashboard del proyecto, copiar la connection string **Directa**
   (hay un selector Pooled/Direct: elegir **Direct**; es la que tiene el
   host *sin* `-pooler`).
3. Ir en Vercel a **Settings → Environment Variables** y agregar (para
   Production; tildar también Preview si querés probar branches):
   - `DATABASE_URL_UNPOOLED`: la **connection string directa** de Neon. La
     integración de Neon en Vercel la agrega sola; la app la usa tanto en
     runtime como en las migraciones. Si no apareció, abrí Neon → Connect,
     desactivá **Connection pooling** y cargala con este nombre en Vercel.
     **NO** usar la pooled (host con `-pooler`): rompe las transacciones
     interactivas de Prisma y `prisma migrate deploy`.
   - `DATABASE_URL`: la deja la integración (pooled). No hace falta tocarla;
     solo se usa como fallback cuando `DATABASE_URL_UNPOOLED` no existe.
   - `APP_USER`: nombre de usuaria (p. ej. `maria`).
   - `APP_PASSWORD_HASH`: hash bcrypt de la contraseña (coste 10):
     ```bash
     node -e "console.log(require('bcryptjs').hashSync('NUEVA-CONTRASEÑA', 10))"
     ```
     Pegar el hash **tal cual** (en Vercel no se escapa nada; el escape
     `\$` es solo para el `.env` local).
   - `SESSION_SECRET`: secreto de firma de sesión:
     ```bash
     openssl rand -base64 32
     ```
   - `WHATSAPP_NUMBER`: número de WhatsApp que recibe las consultas del
     home público. Formato internacional y solo dígitos (código de país
     primero, sin `+`, espacios ni guiones; p. ej. `5491123456789`).
   - `INSTAGRAM_USERNAME`: usuario de Instagram del alquiler, sin `@`
     (p. ej. `losgirasoles147`). Si no está, el botón no se muestra.
4. **Redeploy** (Deployments → ⋯ → Redeploy) para que el build tome las
   variables. Si algo falta o la URL apunta a localhost, el build falla
   rápido con un mensaje `deploy-env:` que dice exactamente qué corregir
   (en vez del críptico `P1001`).
5. Cada push a `main` migra y redespliega solo. Los backups los gestiona el
   proveedor de la base; para un respaldo manual usar el panel de la base.

## Acceso

El home público (`/`) y `/login` no exigen sesión, igual que
`/api/health` (sin datos, solo para monitoreo). La gestión
(`/calendar`, `/reservations`, `/balance`) exige sesión. Hay una usuaria
única definida por `APP_USER`; para rotar la contraseña basta con
actualizar `APP_PASSWORD_HASH` en Vercel.

> Nota de seguridad: la app queda expuesta en internet. Usar una contraseña
> larga y considerar la protección con contraseña deploys de Vercel
> (Deployment Protection) como segunda capa.

## Solución de problemas

- Si `npm ci` no genera `src/generated` (errores de tipos sobre
  `@/generated/prisma/*`), tu npm tiene `ignore-scripts=true`: ejecutá
  `npm run postinstall` una vez o reinstalá con
  `npm ci --ignore-scripts=false`.
- Si los tests fallan con error de conexión, levantar Postgres local
  (`docker start reservas-pg`) y verificar `TEST_DATABASE_URL`.
- `npm audit` puede reportar vulnerabilidades en dependencias del CLI de
  Prisma (`deepmerge-ts`, `mysql2`): son herramienta de build/migración,
  no corren en el servidor ni llegan al navegador; no usar `audit fix
  --force` (baja Prisma de major y rompe el proyecto).
