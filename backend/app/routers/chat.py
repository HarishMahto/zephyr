from fastapi import APIRouter, Depends, HTTPException, status

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.gemini_service import GeminiService
from app.dependencies import get_gemini_service

router = APIRouter(tags=["Chat"])


@router.post("/chat/message", response_model=ChatResponse)
def send_message(
    request: ChatRequest,
    gemini: GeminiService = Depends(get_gemini_service),
) -> ChatResponse:
    """
    Send a message to Zephyr and receive an AI-generated response.
    Maintains conversation history per sessionId.
    """
    try:
        reply = gemini.chat(
            session_id=request.sessionId,
            message=request.message,
            city=request.city,
            aqi=request.currentAQI,
            user_profile=request.userProfile,
        )
        return ChatResponse(reply=reply, sessionId=request.sessionId)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI service temporarily unavailable. Please try again.",
        ) from exc
