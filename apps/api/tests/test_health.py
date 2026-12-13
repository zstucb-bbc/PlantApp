import pytest
from fastapi.testclient import TestClient

from app.main import app, create_app


@pytest.mark.parametrize("path", ["/health", "/api/v1/health"])
def test_health(path: str) -> None:
    with TestClient(app) as client:
        response = client.get(path)

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


@pytest.mark.parametrize(
    ("origin", "allowed_origin"),
    [("http://localhost:5173", "http://localhost:5173"), ("https://example.com", None)],
)
def test_health_cors(
    origin: str, allowed_origin: str | None, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setenv("CORS_ORIGINS", '["http://localhost:5173"]')

    with TestClient(create_app()) as client:
        response = client.get("/api/v1/health", headers={"Origin": origin})

    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == allowed_origin
