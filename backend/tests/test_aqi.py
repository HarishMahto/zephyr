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
    for field in [
        "city",
        "aqi",
        "dominantPollutant",
        "timestamp",
        "pollutants",
    ]:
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


def test_india_heatmap_endpoint(client, mock_aqi_service):
    """India heatmap endpoint returns live/fallback station points."""
    from app.schemas.aqi import IndiaHeatmapResponse, HeatmapPoint

    mock_aqi_service.fetch_india_heatmap.return_value = IndiaHeatmapResponse(
        timestamp="2026-01-01T00:00:00Z",
        source="open-meteo-live",
        points=[
            HeatmapPoint(
                city="Delhi",
                lat=28.61,
                lon=77.21,
                aqi=186,
                pm25=72.0,
                pm10=140.0,
            )
        ],
    )
    response = client.get("/api/aqi/india-heatmap")
    assert response.status_code == 200
    data = response.json()
    assert data["source"] == "open-meteo-live"
    assert len(data["points"]) == 1
