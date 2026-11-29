"""Pydantic schemas for user household profiles and personalised tips."""

from pydantic import BaseModel, Field
from typing import List, Literal, Optional


class UserProfile(BaseModel):
    city: str = Field(..., min_length=1, max_length=100)
    familySize: int = Field(default=2, ge=1, le=20)
    hasChildren: bool = False
    hasElderly: bool = False
    commuteType: Literal["car", "bike", "public", "walk", "wfh"] = "public"
    heatingType: Literal["wood", "gas", "electric", "none"] = "gas"
    isWFH: bool = False
    lifestyle: Literal["active", "moderate", "sedentary"] = "moderate"
    concerns: List[str] = []


class Tip(BaseModel):
    id: str
    category: Literal["morning", "indoor", "commute", "sustainable", "health"]
    title: str
    description: str
    impact: str
    co2Saved: Optional[int] = None
    difficulty: Literal["easy", "medium", "hard"]
    tags: List[str]
