# Plant App Foundation

React, TypeScript, Vite, and Tailwind CSS in `apps/web`; FastAPI, Pydantic, SQLAlchemy, and Alembic in `apps/api`. This is a development scaffold, not a product build. See [the architecture notes](docs/architecture.md) for the production direction.

## Prerequisites (Windows)

- [Docker Desktop](https://docs.docker.com/desktop/setup/install/windows-install/) running with its WSL 2 backend. Check `docker compose version`.
- [Node.js 24 LTS](https://nodejs.org/) and [pnpm](https://pnpm.io/installation). The pnpm version is pinned in `apps/web/package.json`. With Corepack, run `corepack enable pnpm` once, or use `corepack pnpm` in place of `pnpm` below.
- [uv](https://docs.astral.sh/uv/getting-started/installation/) for host Python commands. `uv sync` can install Python 3.14 if needed.

## Start local development

From the repository root in PowerShell, create `.env` once, then start the containers:

```powershell
Copy-Item .env.example .env
docker compose up --build
```

In a second terminal at the repository root, start Vite outside Docker:

```powershell
pnpm --dir apps/web install --frozen-lockfile
pnpm --dir apps/web dev
```

Open <http://localhost:5173>. The placeholder should report **API health: Online**. You can also verify both endpoints directly:

```powershell
Invoke-RestMethod http://localhost:8000/health
Invoke-RestMethod http://localhost:8000/api/v1/health
```

MinIO's console is at <http://localhost:9001>. Sign in with the local `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY` from `.env`. `minio-init` exits successfully after creating the private `plant-media` bucket; PostgreSQL and MinIO data persist across `docker compose down`.

The root `.env` has working, local-only placeholders. `DATABASE_URL` and `S3_ENDPOINT` use container service names, while `VITE_API_URL` is the browser-facing URL. If you change PostgreSQL credentials or its database name, update `DATABASE_URL` too (URL-encode special characters in credentials). If you change `API_PORT`, update `VITE_API_URL` and restart Vite. Never put secrets in `VITE_*` variables.

## Checks and migrations

```powershell
pnpm --dir apps/web lint
pnpm --dir apps/web typecheck
pnpm --dir apps/web build

Push-Location apps/api
uv sync --locked
uv run --locked ruff check .
uv run --locked ruff format --check .
uv run --locked pytest
Pop-Location
```

Backend tests don't require Docker. To run migrations against the Compose database from the repository root:

```powershell
docker compose exec api alembic upgrade head
```

There are no application migrations yet. Stop the local services with `docker compose down` when finished.
