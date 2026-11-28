"""Tests for AQI router."""


def test_aqi_success(client):
    """Valid city returns AQI data."""
    response = client.get("/api/aqi", params={"city": "Delhi"})
    assert response.status_code == 200
    data = response.json()
    assert "aqi" in data
    assert "city" in data
    assert "pollutants" in data
    assert isinstance(data["aqi"], int)


def test_aqi_data_shape(client):
    """AQI response includes required fields."""
    response = client.get("/api/aqi", params={"city": "Delhi"})
    data = response.json()
    for field in ["city", "aqi", "dominantPollutant", "timestamp", "pollutants"]:
        assert field in data


def test_aqi_missing_city_fails(client):
    """Missing city query param returns 422."""
    response = client.get("/api/aqi")
    assert response.status_code == 422


def test_aqi_service_error_returns_503(client, mock_aqi_service):
    """AQI service failure returns 503."""
    mock_aqi_service.fetch.side_effect = RuntimeError("Network error")
    response = client.get("/api/aqi", params={"city": "UnknownCity"})
    assert response.status_code == 503


def test_aqi_city_validation(client):
    """Empty city string fails validation."""
    response = client.get("/api/aqi", params={"city": ""})
    assert response.status_code == 422
