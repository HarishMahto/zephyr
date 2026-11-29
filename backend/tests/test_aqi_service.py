"""Tests for AQIService."""

from unittest.mock import MagicMock, patch
from app.services.aqi_service import AQIService, _uv_level, _weather_condition


def test_uv_level_and_weather_condition_helpers():
    assert _uv_level(1.5) == "Low"
    assert _uv_level(4.0) == "Moderate"
    assert _uv_level(6.5) == "High"
    assert _uv_level(9.0) == "Very High"
    assert _uv_level(12.0) == "Extreme"

    assert _weather_condition(0) == "Clear Sky"
    assert _weather_condition(2) == "Partly Cloudy"
    assert _weather_condition(45) == "Fog / Haze"
    assert _weather_condition(61) == "Rain"
    assert _weather_condition(95) == "Thunderstorm"
    assert _weather_condition(999) == "Cloudy"


def test_aqi_service_waqi_success_and_cache():
    """AQIService fetches from WAQI + weather/UV and caches result."""
    waqi_resp = MagicMock()
    waqi_resp.json.return_value = {
        "status": "ok",
        "data": {
            "aqi": 155,
            "dominentpol": "pm25",
            "city": {"name": "Delhi, India"},
            "iaqi": {
                "pm25": {"v": 65.2},
                "pm10": {"v": 120.0},
                "no2": {"v": 42.1},
            },
        },
    }
    weather_resp = MagicMock()
    weather_resp.json.return_value = {
        "current": {
            "temperature_2m": 18.5,
            "relative_humidity_2m": 62,
            "wind_speed_10m": 7.4,
            "weather_code": 45,
            "uv_index": 3.2,
        },
        "daily": {"uv_index_max": [5.1]},
    }

    with (
        patch("app.services.aqi_service.settings.GOOGLE_MAPS_API_KEY", ""),
        patch("app.services.aqi_service.httpx.Client") as mock_http_cls,
    ):
        mock_http = MagicMock()
        mock_http.__enter__.return_value = mock_http
        mock_http.get.side_effect = [waqi_resp, weather_resp]
        mock_http_cls.return_value = mock_http

        service = AQIService()
        result1 = service.fetch("Delhi")
        assert result1.aqi == 155
        assert result1.city == "Delhi, India"
        assert result1.pollutants["pm25"] == 65.2
        assert result1.weather is not None
        assert result1.weather.condition == "Fog / Haze"
        assert result1.uv is not None
        assert result1.uv.level == "Moderate"

        # Second call hits cache — no additional HTTP calls
        result2 = service.fetch("delhi")
        assert result2.aqi == 155
        assert mock_http.get.call_count == 2


def test_aqi_service_fallback_to_open_meteo_and_weather_error():
    """AQIService falls back to Open-Meteo when WAQI fails."""
    waqi_resp = MagicMock()
    waqi_resp.json.return_value = {
        "status": "error",
        "data": "Unknown station",
    }

    open_meteo_resp = MagicMock()
    open_meteo_resp.json.return_value = {
        "current": {
            "european_aqi": 82,
            "pm2_5": 24.5,
            "pm10": 48.0,
            "nitrogen_dioxide": 31.2,
            "ozone": 45.0,
        }
    }

    with (
        patch("app.services.aqi_service.settings.GOOGLE_MAPS_API_KEY", ""),
        patch("app.services.aqi_service.httpx.Client") as mock_http_cls,
    ):
        mock_http = MagicMock()
        mock_http.__enter__.return_value = mock_http
        mock_http.get.side_effect = [
            waqi_resp,
            open_meteo_resp,
            RuntimeError("weather down"),
        ]
        mock_http_cls.return_value = mock_http

        service = AQIService()
        result = service.fetch("London", lat=51.5074, lon=-0.1278)
        assert result.city == "London"
        assert result.aqi == 82
        assert result.pollutants["pm25"] == 24.5
        assert result.pollutants["o3"] == 45.0
        assert result.weather is None
        assert result.uv is None


def test_fetch_india_heatmap_live_cache_and_fallback():
    """AQIService fetches 24-city heatmap, caches it, falls back on error."""
    batch_items = [
        {"current": {"us_aqi": 150, "pm2_5": 60.0, "pm10": 110.0}}
        for _ in range(24)
    ]
    live_resp = MagicMock()
    live_resp.json.return_value = batch_items

    with (
        patch("app.services.aqi_service.settings.GOOGLE_MAPS_API_KEY", ""),
        patch("app.services.aqi_service.httpx.Client") as mock_http_cls,
    ):
        mock_http = MagicMock()
        mock_http.__enter__.return_value = mock_http
        mock_http.get.return_value = live_resp
        mock_http_cls.return_value = mock_http

        service = AQIService()
        res1 = service.fetch_india_heatmap()
        assert res1.source == "open-meteo-live"
        assert len(res1.points) == 24
        assert res1.points[0].aqi == 150

        # Cached call
        res2 = service.fetch_india_heatmap()
        assert res2.source == "open-meteo-live"
        assert mock_http.get.call_count == 1

    # Fallback on error
    with (
        patch("app.services.aqi_service.settings.GOOGLE_MAPS_API_KEY", ""),
        patch("app.services.aqi_service.httpx.Client") as mock_http_cls,
    ):
        mock_http = MagicMock()
        mock_http.__enter__.return_value = mock_http
        mock_http.get.side_effect = RuntimeError("timeout")
        mock_http_cls.return_value = mock_http

        service = AQIService()
        res_fb = service.fetch_india_heatmap()
        assert res_fb.source == "baseline-fallback"
        assert len(res_fb.points) == 24


def test_fetch_google_aqi_when_key_set():
    """AQIService uses Google Air Quality API when key is configured."""
    google_resp = MagicMock()
    google_resp.json.return_value = {
        "indexes": [{"aqi": 145, "dominantPollutant": "pm25"}],
        "pollutants": [{"code": "pm25", "concentration": {"value": 54.2}}],
    }
    weather_resp = MagicMock()
    weather_resp.json.return_value = {
        "current": {
            "temperature_2m": 20.0,
            "relative_humidity_2m": 55,
            "wind_speed_10m": 5.0,
            "weather_code": 0,
            "uv_index": 4.0,
        },
        "daily": {"uv_index_max": [5.0]},
    }

    with (
        patch(
            "app.services.aqi_service.settings.GOOGLE_MAPS_API_KEY",
            "test-gmaps-key",
        ),
        patch("app.services.aqi_service.httpx.Client") as mock_http_cls,
    ):
        mock_http = MagicMock()
        mock_http.__enter__.return_value = mock_http
        mock_http.post.return_value = google_resp
        mock_http.get.return_value = weather_resp
        mock_http_cls.return_value = mock_http

        service = AQIService()
        result = service.fetch("Delhi")
        assert result.aqi == 145
        assert result.station == "Google Air Quality API"
        assert result.pollutants["pm25"] == 54.2


def test_fetch_sets_coordinates_when_provider_omits_them():
    """fetch populates coordinates if the underlying provider returns None."""
    from app.schemas.aqi import AQIData

    service = AQIService()
    bare_aqi = AQIData(
        city="Pune",
        aqi=88,
        dominantPollutant="pm25",
        timestamp="2026-01-01T00:00:00Z",
        pollutants={"pm25": 30.0},
        coordinates=None,
    )
    with (
        patch.object(service, "_fetch_waqi", return_value=bare_aqi),
        patch.object(service, "_fetch_weather_uv", return_value=(None, None)),
    ):
        result = service.fetch("Pune")
        assert result.coordinates == {"lat": 18.5204, "lon": 73.8567}
