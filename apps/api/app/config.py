from pydantic import SecretStr
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_env: str = "local"
    database_url: SecretStr | None = None
    s3_endpoint: str | None = None
    s3_bucket: str = "plant-media"
    s3_access_key_id: str | None = None
    s3_secret_access_key: SecretStr | None = None
    cors_origins: tuple[str, ...] = ("http://localhost:5173", "http://127.0.0.1:5173")

    def require_database_url(self) -> str:
        if not self.database_url:
            raise RuntimeError("Set DATABASE_URL before connecting to the database.")
        return self.database_url.get_secret_value()
