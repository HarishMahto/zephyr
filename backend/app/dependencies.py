"""Shared FastAPI dependency providers."""

from functools import lru_cache
from app.services.gemini_service import GeminiService
from app.services.aqi_service import AQIService


@lru_cache(maxsize=1)
def get_gemini_service() -> GeminiService:
    """Singleton Gemini service."""
    return GeminiService()


@lru_cache(maxsize=1)
def get_aqi_service() -> AQIService:
    """Singleton AQI service."""
    return AQIService()
