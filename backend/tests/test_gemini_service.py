"""Tests for GeminiService."""
from unittest.mock import MagicMock, patch
from app.services.gemini_service import GeminiService


def test_gemini_service_chat_and_history():
    """GeminiService sends message, stores history, and clears session."""
    with patch("app.services.gemini_service.genai.Client") as mock_client_cls:
        mock_client = MagicMock()
        mock_response = MagicMock()
        mock_response.text = "Use an N95 mask outdoors."
        mock_client.models.generate_content.return_value = mock_response
        mock_client_cls.return_value = mock_client

        service = GeminiService()
        reply = service.chat(
            session_id="s1",
            message="What mask should I wear?",
            city="Delhi",
            aqi=210,
            user_profile={"familySize": 3},
        )

        assert reply == "Use an N95 mask outdoors."
        assert len(service._get_history("s1")) == 2

        # Second turn includes prior history
        mock_response.text = "Also run a HEPA purifier indoors."
        reply2 = service.chat(session_id="s1", message="Anything else?")
        assert reply2 == "Also run a HEPA purifier indoors."
        assert len(service._get_history("s1")) == 4

        service.clear_session("s1")
        assert service._get_history("s1") == []


def test_gemini_service_truncates_history():
    """History is capped at MAX_HISTORY."""
    with patch("app.services.gemini_service.genai.Client") as mock_client_cls:
        mock_client = MagicMock()
        mock_response = MagicMock()
        mock_response.text = "OK"
        mock_client.models.generate_content.return_value = mock_response
        mock_client_cls.return_value = mock_client

        service = GeminiService()
        for i in range(15):
            service.chat(session_id="s_long", message=f"msg {i}")

        assert len(service._get_history("s_long")) == service.MAX_HISTORY
