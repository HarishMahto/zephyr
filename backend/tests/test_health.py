"""Tests for health check endpoint."""


def test_health_check(client):
    """Health endpoint returns 200 with correct payload."""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "zephyr-api"
    assert "version" in data


def test_health_check_response_shape(client):
    """Health response has all expected keys."""
    response = client.get("/api/health")
    data = response.json()
    assert all(k in data for k in ["status", "service", "version"])
