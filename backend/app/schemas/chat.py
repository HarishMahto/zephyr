"""Pydantic request and response schemas for AI chat endpoints."""

from pydantic import BaseModel, Field
from typing import List, Optional


class GroundingSource(BaseModel):
    title: str
    url: str


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    sessionId: str = Field(..., min_length=1, max_length=100)
    city: Optional[str] = Field(None, max_length=100)
    currentAQI: Optional[int] = Field(None, ge=0, le=1000)
    userProfile: Optional[dict] = None


class ChatResponse(BaseModel):
    reply: str
    sessionId: str
    sources: List[GroundingSource] = []
