"""Tests for chat router."""


def test_chat_success(client):
    """Valid chat request returns AI reply."""
    response = client.post(
        "/api/chat/message",
        json={
            "message": "What is the best mask for PM2.5?",
            "sessionId": "test_session_123",
            "city": "Delhi",
            "currentAQI": 178,
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "reply" in data
    assert "sessionId" in data
    assert data["sessionId"] == "test_session_123"


def test_chat_without_optional_fields(client):
    """Chat works with only required fields."""
    response = client.post(
        "/api/chat/message",
        json={
            "message": "How can I improve indoor air quality?",
            "sessionId": "session_456",
        },
    )
    assert response.status_code == 200
    assert response.json()["reply"]


def test_chat_empty_message_fails(client):
    """Empty message returns validation error."""
    response = client.post(
        "/api/chat/message",
        json={
            "message": "",
            "sessionId": "session_789",
        },
    )
    assert response.status_code == 422


def test_chat_message_too_long_fails(client):
    """Message over 2000 chars returns validation error."""
    response = client.post(
        "/api/chat/message",
        json={
            "message": "x" * 2001,
            "sessionId": "session_long",
        },
    )
    assert response.status_code == 422


def test_chat_gemini_value_error_returns_422(client, mock_gemini):
    """ValueError from GeminiService returns 422."""
    mock_gemini.chat_with_sources.side_effect = ValueError(
        "Invalid prompt value"
    )
    response = client.post(
        "/api/chat/message",
        json={
            "message": "Test message",
            "sessionId": "session_val_err",
        },
    )
    assert response.status_code == 422


def test_chat_gemini_error_returns_503(client, mock_gemini):
    """Gemini service error returns 503."""
    mock_gemini.chat_with_sources.side_effect = RuntimeError(
        "Gemini API quota exceeded"
    )
    response = client.post(
        "/api/chat/message",
        json={
            "message": "Test message",
            "sessionId": "session_error",
        },
    )
    assert response.status_code == 503


def test_chat_with_user_profile(client):
    """Chat with user profile passes profile to Gemini."""
    response = client.post(
        "/api/chat/message",
        json={
            "message": "Any tips for my family?",
            "sessionId": "session_profile",
            "city": "Mumbai",
            "currentAQI": 120,
            "userProfile": {
                "city": "Mumbai",
                "familySize": 3,
                "hasChildren": True,
                "hasElderly": False,
                "commuteType": "public",
                "heatingType": "electric",
                "isWFH": False,
                "lifestyle": "active",
                "concerns": [],
            },
        },
    )
    assert response.status_code == 200
