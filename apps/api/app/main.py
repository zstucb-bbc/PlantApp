from typing import Literal

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.config import Settings


class HealthResponse(BaseModel):
    status: Literal["ok"] = "ok"


def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings if settings is not None else Settings()
    api = FastAPI(title="Plant App API", version="0.1.0")
    api.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_methods=["GET"])

    @api.get("/health")
    @api.get("/api/v1/health")
    def health() -> HealthResponse:
        return HealthResponse()

    return api


app = create_app()
