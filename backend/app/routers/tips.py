import uuid
from fastapi import APIRouter, Depends, HTTPException, status

from app.schemas.profile import UserProfile, Tip
from app.services.gemini_service import GeminiService
from app.dependencies import get_gemini_service

router = APIRouter(tags=["Tips"])

TIPS_PROMPT_TEMPLATE = """
Based on this user profile, generate exactly 6 personalized air quality
tips as a JSON array.

User Profile:
- City: {city}
- Family size: {family_size}
- Has children: {has_children}
- Has elderly: {has_elderly}
- Commute: {commute}
- Heating: {heating}
- Lifestyle: {lifestyle}
- Concerns: {concerns}

Return ONLY valid JSON array with this exact structure (no markdown):
[
  {{
    "id": "uuid",
    "category": "morning|indoor|commute|sustainable|health",
    "title": "Short actionable title",
    "description": "2-3 sentence detailed explanation",
    "impact": "Specific measurable benefit",
    "co2Saved": null_or_integer_grams_per_day,
    "difficulty": "easy|medium|hard",
    "tags": ["tag1", "tag2", "tag3"]
  }}
]

Make tips highly specific to the user's city ({city}),
family composition, and stated concerns.
"""


@router.post("/tips", response_model=list[Tip])
def get_tips(
    profile: UserProfile,
    gemini: GeminiService = Depends(get_gemini_service),
) -> list[Tip]:
    """Generate AI-personalized tips based on user profile."""
    import json

    prompt = TIPS_PROMPT_TEMPLATE.format(
        city=profile.city,
        family_size=profile.familySize,
        has_children="Yes" if profile.hasChildren else "No",
        has_elderly="Yes" if profile.hasElderly else "No",
        commute=profile.commuteType,
        heating=profile.heatingType,
        lifestyle=profile.lifestyle,
        concerns=", ".join(profile.concerns) or "general health",
    )

    try:
        raw = gemini.chat(
            session_id=f"tips_{profile.city}_{uuid.uuid4().hex[:8]}",
            message=prompt,
        )
        # Strip any markdown code fences
        raw = raw.strip()
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]

        tips_data: list[dict] = json.loads(raw.strip())
        tips = []
        for item in tips_data:
            item["id"] = item.get("id") or str(uuid.uuid4())
            tips.append(Tip(**item))
        return tips

    except (json.JSONDecodeError, KeyError, TypeError) as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Could not generate tips. Please try again.",
        ) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI service temporarily unavailable.",
        ) from exc
