# HRMS

Human Resource Management System: employees, attendance, leave, holidays, announcements and chat.

| Part     | Stack                                              | Runs on                  |
|----------|----------------------------------------------------|--------------------------|
| Frontend | React 18, Vite, Tailwind                           | http://localhost:5173    |
| Backend  | Express 5, TypeScript, Sequelize, PostgreSQL       | http://localhost:3000    |
| Chat     | [Tinode](https://github.com/tinode/chat) server    | http://localhost:6060    |

## Quick start

You need **Node.js 22+** and **Docker Desktop** (running).

```bash
git clone https://github.com/DelTa-0/HRMS.git
cd HRMS
npm run setup
npm run dev
```

Then open http://localhost:5173 and sign in with the HR admin that setup created:

- **Email:** `admin@example.com`
- **Password:** the `SEED_ADMIN_PASSWORD` value in `backend/.env`

### What `npm run setup` does

1. Installs the backend and frontend dependencies.
2. Creates `backend/.env` from `backend/.env.example`, generating every secret
   (JWT secret, database passwords, Tinode keys, admin password).
3. Starts PostgreSQL and the Tinode chat server with Docker Compose.
4. Runs the database migrations and seeds the first HR admin.

It's safe to run again. It never overwrites existing `.env` values or data.

## Everyday commands

Run these from the repo root:

| Command                  | What it does                                         |
|--------------------------|------------------------------------------------------|
| `npm run dev`            | Starts backend + frontend together (Ctrl+C stops both) |
| `npm run dev:backend`    | Backend only                                         |
| `npm run dev:frontend`   | Frontend only                                        |
| `npm run services:up`    | Starts the Docker services (database + chat)         |
| `npm run services:down`  | Stops them (data is kept in Docker volumes)          |
| `npm run db:migrate`     | Applies pending migrations                           |
| `npm run db:seed`        | Runs seeders that haven't run yet                    |

## Configuration

Everything lives in `backend/.env`. See `backend/.env.example` for every option.

- **Database:** by default the app uses the `hrms-db` container on port **5433**,
  so it doesn't clash with a local PostgreSQL on 5432. To use your own PostgreSQL,
  set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` and `DB_NAME`.
- **Email:** optional. With `MAIL_USER`/`MAIL_PASS` empty, nothing is sent, and the
  backend console prints the verification link or password-reset OTP instead.
- **Frontend API URL:** `frontend/.env` (`VITE_API_URI`). Defaults to `http://localhost:3000/api/v1`.

## Chat

The backend creates a Tinode account for each HRMS user: the login is `hrms<userId>`,
and the password is derived from `TINODE_PASSWORD_SECRET`. Existing users get an
account on first use.

`GET /api/v1/chat/token` (authenticated) returns everything a client needs to connect
with the [Tinode JS SDK](https://github.com/tinode/tinode-js): `token` (log in with the
`token` scheme), `expires`, `tinodeUid`, `wsUrl` and `apiKey`. The frontend doesn't
have a chat screen yet.

## Database migrations

The original migration history couldn't be replayed on an empty database, so it was
squashed into `backend/src/database/baseline/schema.sql`. The first migration applies
that file to a fresh database, and skips it on databases that already have the schema.
The old files are kept in `backend/src/database/migrations-archive/` for reference.
Add new migrations to `backend/src/database/migrations/` as usual:

```bash
cd backend
npx sequelize-cli migration:generate --name your-change
```

## Troubleshooting

- **`Docker is not running`:** start Docker Desktop and run `npm run setup` again.
- **Port already in use:** something else is on 3000, 5173, 5433 or 6060. Stop it,
  or change `PORT` / `HRMS_DB_HOST_PORT` in `backend/.env`. If you change the
  frontend port, update `CORS_ORIGIN` to match.
- **Backend doesn't pick up `.env` changes:** restart `npm run dev`.
