"""Tests for GeminiService."""

from unittest.mock import MagicMock, patch
from app.services.gemini_service import GeminiService


def test_gemini_service_chat_and_history():
    """GeminiService sends message and stores history."""
    with patch("app.services.gemini_service.genai.Client") as mock_client_cls:
        mock_client = MagicMock()
        mock_response = MagicMock()
        mock_response.text = "Use an N95 mask outdoors."
        chunk = MagicMock()
        chunk.web.uri = "https://www.who.int/air"
        chunk.web.title = "WHO Air Quality"
        mock_response.candidates = [MagicMock()]
        mock_response.candidates[0].grounding_metadata.grounding_chunks = [
            chunk
        ]
        mock_client.models.generate_content.return_value = mock_response
        mock_client_cls.return_value = mock_client

        service = GeminiService()
        reply, sources = service.chat_with_sources(
            session_id="s1",
            message="What mask should I wear?",
            city="Delhi",
            aqi=210,
            user_profile={"familySize": 3},
            use_search=True,
        )

        assert reply == "Use an N95 mask outdoors."
        assert len(sources) == 1
        assert sources[0]["title"] == "WHO Air Quality"
        assert len(service._get_history("s1")) == 2

        # Second turn via .chat() without search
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


def test_extract_sources_handles_empty_and_malformed_response():
    """_extract_sources returns [] on empty candidates or unexpected errors."""
    empty_resp = MagicMock()
    empty_resp.candidates = []
    assert GeminiService._extract_sources(empty_resp) == []

    class BrokenResponse:
        @property
        def candidates(self):
            raise RuntimeError("corrupt metadata")

    assert GeminiService._extract_sources(BrokenResponse()) == []
