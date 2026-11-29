"""Tests for tips router."""

import json


def test_get_tips_success(client, mock_gemini, sample_profile):
    """Valid profile returns 6 AI-generated tips."""
    tips_payload = [
        {
            "id": "tip-1",
            "category": "morning",
            "title": "Check AQI first",
            "description": "Check AQI before opening windows.",
            "impact": "Reduces PM2.5 by 35%",
            "co2Saved": 100,
            "difficulty": "easy",
            "tags": ["morning", "aqi"],
        }
    ]
    mock_gemini.chat.return_value = json.dumps(tips_payload)

    response = client.post("/api/tips", json=sample_profile)
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == "Check AQI first"


def test_get_tips_strips_markdown_fences(client, mock_gemini, sample_profile):
    """Tips router strips ```json ... ``` markdown fences."""
    tips_payload = [
        {
            "category": "indoor",
            "title": "Use HEPA purifier",
            "description": "Run HEPA purifier in bedrooms.",
            "impact": "Cuts indoor PM2.5 by 60%",
            "co2Saved": None,
            "difficulty": "medium",
            "tags": ["indoor"],
        }
    ]
    mock_gemini.chat.return_value = f"```json\n{json.dumps(tips_payload)}\n```"

    response = client.post("/api/tips", json=sample_profile)
    assert response.status_code == 200
    data = response.json()
    assert data[0]["id"]  # auto-generated UUID when omitted
    assert data[0]["category"] == "indoor"


def test_get_tips_invalid_json_returns_503(
    client, mock_gemini, sample_profile
):
    """Malformed JSON from Gemini returns 503."""
    mock_gemini.chat.return_value = "Not valid JSON"

    response = client.post("/api/tips", json=sample_profile)
    assert response.status_code == 503
    assert "Could not generate tips" in response.json()["detail"]


def test_get_tips_gemini_exception_returns_503(
    client, mock_gemini, sample_profile
):
    """Unhandled exception from Gemini returns 503."""
    mock_gemini.chat.side_effect = RuntimeError("API failure")

    response = client.post("/api/tips", json=sample_profile)
    assert response.status_code == 503
    assert "unavailable" in response.json()["detail"]


def test_get_tips_invalid_profile_returns_422(client):
    """Invalid profile fails Pydantic validation."""
    response = client.post("/api/tips", json={"city": ""})
    assert response.status_code == 422
