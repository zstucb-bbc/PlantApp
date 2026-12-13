# Infrastructure

Local infrastructure is defined by [`compose.yaml`](../compose.yaml) and [`.env.example`](../.env.example) at the repository root. Docker Compose manages the PostgreSQL and MinIO volumes.

The local [MinIO Dockerfile](minio/Dockerfile) builds server and bucket-initializer images from Alpine's public MinIO packages, so local setup does not require access to MinIO's upstream image registry.

See the [architecture notes](../docs/architecture.md) for the intended production split.
