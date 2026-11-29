"""Gemini multi-turn chat service with Google Search Grounding."""

import os
from typing import Any, Dict, List, Tuple
from google import genai
from google.genai import types as genai_types

from app.config import settings
from app.services.prompt_builder import build_system_prompt


class GeminiService:
    """Wrapper around Google GenAI SDK for multi-turn chat."""

    MODEL = "gemini-2.0-flash"
    MAX_HISTORY = 20  # messages to keep in context

    def __init__(self) -> None:
        api_key = settings.GEMINI_API_KEY or os.environ.get("GEMINI_API_KEY", "")
        self._client = genai.Client(api_key=api_key)
        # In-memory session store: { sessionId: [history items] }
        self._sessions: Dict[str, List[genai_types.Content]] = {}

    def _get_history(self, session_id: str) -> List[genai_types.Content]:
        return self._sessions.get(session_id, [])

    def _save_history(
        self, session_id: str, history: List[genai_types.Content]
    ) -> None:
        start = -self.MAX_HISTORY
        self._sessions[session_id] = history[start:]

    @staticmethod
    def _extract_sources(response: object) -> List[Dict[str, str]]:
        """Extract Google Search grounding citations from response metadata."""
        sources: List[Dict[str, str]] = []
        try:
            candidates = getattr(response, "candidates", None) or []
            if not candidates:
                return sources
            metadata = getattr(candidates[0], "grounding_metadata", None)
            chunks = getattr(metadata, "grounding_chunks", None) or []
            seen: set[str] = set()
            for chunk in chunks:
                web = getattr(chunk, "web", None)
                if web and getattr(web, "uri", None) and web.uri not in seen:
                    seen.add(web.uri)
                    sources.append(
                        {
                            "title": getattr(web, "title", None) or web.uri,
                            "url": web.uri,
                        }
                    )
        except Exception:
            return []
        return sources[:4]

    def chat_with_sources(
        self,
        session_id: str,
        message: str,
        city: str | None = None,
        aqi: int | None = None,
        user_profile: dict | None = None,
        use_search: bool = True,
    ) -> Tuple[str, List[Dict[str, str]]]:
        """Send a message with optional Google Search grounding and return reply + sources."""
        system_prompt = build_system_prompt(
            city=city, aqi=aqi, user_profile=user_profile
        )
        history = self._get_history(session_id)

        tools: List[Any] | None = (
            [genai_types.Tool(google_search=genai_types.GoogleSearch())]
            if use_search
            else None
        )

        response = self._client.models.generate_content(
            model=self.MODEL,
            contents=[
                *history,
                genai_types.Content(
                    role="user",
                    parts=[genai_types.Part(text=message)],
                ),
            ],
            config=genai_types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.7,
                max_output_tokens=1024,
                tools=tools,
                safety_settings=[
                    genai_types.SafetySetting(
                        category=genai_types.HarmCategory.HARM_CATEGORY_HARASSMENT,
                        threshold=genai_types.HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                    ),
                ],
            ),
        )

        reply_text: str = getattr(response, "text", None) or ""
        sources = self._extract_sources(response) if use_search else []

        updated_history = [
            *history,
            genai_types.Content(
                role="user",
                parts=[genai_types.Part(text=message)],
            ),
            genai_types.Content(
                role="model",
                parts=[genai_types.Part(text=reply_text)],
            ),
        ]
        self._save_history(session_id, updated_history)
        return reply_text, sources

    def chat(
        self,
        session_id: str,
        message: str,
        city: str | None = None,
        aqi: int | None = None,
        user_profile: dict | None = None,
        use_search: bool = False,
    ) -> str:
        """Send a message and return the AI reply text."""
        reply_text, _ = self.chat_with_sources(
            session_id=session_id,
            message=message,
            city=city,
            aqi=aqi,
            user_profile=user_profile,
            use_search=use_search,
        )
        return reply_text

    def clear_session(self, session_id: str) -> None:
        """Remove session history."""
        self._sessions.pop(session_id, None)
