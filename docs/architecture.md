# Foundation architecture

Locally, the Vite dev server runs on the host. The browser calls the FastAPI container through `VITE_API_URL`, which is a public build-time variable. The API can reach PostgreSQL and MinIO by their Compose service names. Compose manages both data volumes and initializes a private `plant-media` bucket by default.

`/health` and `/api/v1/health` are liveness checks, not database or storage probes. Alembic uses the API's SQLAlchemy metadata and `DATABASE_URL`. There are no application tables or image operations yet.

## Production direction

- **Web:** Build `apps/web` with pnpm on Vercel and serve `dist`. Set `VITE_API_URL` to the public HTTPS API origin before building.
- **API:** Build the Docker image with `apps/api` as its context. Inject configuration and credentials at runtime. Set `CORS_ORIGINS` to a JSON array of permitted frontend origins rather than allowing all origins.
- **Database:** Use Lakebase or another PostgreSQL service with the provider's required TLS and authentication. Run `alembic upgrade head` separately from API startup.
- **Images:** Use a private bucket in an S3-compatible service. The Compose MinIO instance and its root credentials are for local development only.

Deployment and cloud resources are not part of this scaffold.
