"""Gemini multi-turn chat service."""
import os
from typing import Dict, List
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
        # Keep only the last MAX_HISTORY messages
        self._sessions[session_id] = history[-self.MAX_HISTORY:]

    def chat(
        self,
        session_id: str,
        message: str,
        city: str | None = None,
        aqi: int | None = None,
        user_profile: dict | None = None,
    ) -> str:
        """Send a message and return the AI reply."""
        system_prompt = build_system_prompt(city=city, aqi=aqi, user_profile=user_profile)
        history = self._get_history(session_id)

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
                safety_settings=[
                    genai_types.SafetySetting(
                        category=genai_types.HarmCategory.HARM_CATEGORY_HARASSMENT,
                        threshold=genai_types.HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
                    ),
                ],
            ),
        )

        reply_text: str = response.text or ""

        # Update session history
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
        return reply_text

    def clear_session(self, session_id: str) -> None:
        """Remove session history."""
        self._sessions.pop(session_id, None)
