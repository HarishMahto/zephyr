"""Shared pytest fixtures."""

import pytest
from fastapi.testclient import TestClient
from unittest.mock import MagicMock

from app.main import app
from app.dependencies import get_gemini_service, get_aqi_service
from app.schemas.aqi import AQIData


@pytest.fixture
def mock_gemini():
    """Mock GeminiService."""
    mock = MagicMock()
    mock.chat.return_value = (
        "Here are some tips to help you breathe cleaner air today."
    )
    mock.chat_with_sources.return_value = (
        "Here are some tips to help you breathe cleaner air today.",
        [{"title": "WHO Air Quality", "url": "https://www.who.int"}],
    )
    return mock


@pytest.fixture
def mock_aqi_service():
    """Mock AQIService."""
    mock = MagicMock()
    mock.fetch.return_value = AQIData(
        city="Delhi",
        aqi=178,
        dominantPollutant="pm25",
        timestamp="2024-01-01T10:00:00Z",
        pollutants={"pm25": 68.4, "pm10": 142.1, "no2": 58.3},
    )
    return mock


@pytest.fixture
def client(mock_gemini, mock_aqi_service):
    """Test client with mocked dependencies."""
    app.dependency_overrides[get_gemini_service] = lambda: mock_gemini
    app.dependency_overrides[get_aqi_service] = lambda: mock_aqi_service
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


@pytest.fixture
def sample_profile():
    return {
        "city": "Delhi",
        "familySize": 4,
        "hasChildren": True,
        "hasElderly": False,
        "commuteType": "public",
        "heatingType": "gas",
        "isWFH": False,
        "lifestyle": "moderate",
        "concerns": ["Children's health", "Indoor air quality"],
    }
