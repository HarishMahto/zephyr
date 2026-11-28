"""Tests for AQIService."""
from unittest.mock import MagicMock, patch
from app.services.aqi_service import AQIService


def test_aqi_service_waqi_success_and_cache():
    """AQIService fetches from WAQI and caches result."""
    mock_resp = MagicMock()
    mock_resp.json.return_value = {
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

    with patch("app.services.aqi_service.httpx.Client") as mock_http_cls:
        mock_http = MagicMock()
        mock_http.__enter__.return_value = mock_http
        mock_http.get.return_value = mock_resp
        mock_http_cls.return_value = mock_http

        service = AQIService()
        result1 = service.fetch("Delhi")
        assert result1.aqi == 155
        assert result1.city == "Delhi, India"
        assert result1.pollutants["pm25"] == 65.2

        # Second call hits cache — no additional HTTP call
        result2 = service.fetch("delhi")
        assert result2.aqi == 155
        assert mock_http.get.call_count == 1


def test_aqi_service_fallback_to_open_meteo():
    """AQIService falls back to Open-Meteo when WAQI fails."""
    waqi_resp = MagicMock()
    waqi_resp.json.return_value = {"status": "error", "data": "Unknown station"}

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

    with patch("app.services.aqi_service.httpx.Client") as mock_http_cls:
        mock_http = MagicMock()
        mock_http.__enter__.return_value = mock_http
        mock_http.get.side_effect = [waqi_resp, open_meteo_resp]
        mock_http_cls.return_value = mock_http

        service = AQIService()
        result = service.fetch("London")
        assert result.city == "London"
        assert result.aqi == 82
        assert result.pollutants["pm25"] == 24.5
        assert result.pollutants["o3"] == 45.0
