"""Tests for config and dependencies."""

from unittest.mock import patch
from app.config import Settings
from app.dependencies import get_gemini_service, get_aqi_service


def test_settings_allowed_origins_dev():
    s = Settings(ENVIRONMENT="development", FRONTEND_URL="https://zephyr.vercel.app")
    assert "https://zephyr.vercel.app" in s.ALLOWED_ORIGINS
    assert "http://localhost:5173" in s.ALLOWED_ORIGINS


def test_settings_allowed_origins_prod():
    s = Settings(ENVIRONMENT="production", FRONTEND_URL="https://zephyr.vercel.app")
    assert s.ALLOWED_ORIGINS == ["https://zephyr.vercel.app"]


def test_dependency_singletons():
    get_gemini_service.cache_clear()
    get_aqi_service.cache_clear()
    with patch("app.services.gemini_service.genai.Client"):
        g1 = get_gemini_service()
        g2 = get_gemini_service()
        assert g1 is g2

    a1 = get_aqi_service()
    a2 = get_aqi_service()
    assert a1 is a2
