"""Dynamic system prompt builder for Zephyr."""

from typing import Optional


def build_system_prompt(
    city: Optional[str] = None,
    aqi: Optional[int] = None,
    user_profile: Optional[dict] = None,
) -> str:
    """Construct a context-aware system prompt for Zephyr."""

    aqi_context = ""
    if city and aqi is not None:
        level = _aqi_label(aqi)
        aqi_context = (
            f"\n\nCURRENT CONTEXT:\n"
            f"- User's city: {city}\n"
            f"- Current AQI: {aqi} ({level})\n"
            f"- Dominant pollutants for this region at this time are typical of "
            f"{'severe winter smog' if aqi > 150 else 'moderate urban pollution'}."
        )

    profile_context = ""
    if user_profile:
        profile_context = (
            f"\n\nUSER PROFILE:\n"
            f"- Family size: {user_profile.get('familySize', 'unknown')}\n"
            f"- Children present: {'Yes' if user_profile.get('hasChildren') else 'No'}\n"
            f"- Elderly present: {'Yes' if user_profile.get('hasElderly') else 'No'}\n"
            f"- Commute type: {user_profile.get('commuteType', 'unknown')}\n"
            f"- Heating: {user_profile.get('heatingType', 'unknown')}\n"
            f"- Lifestyle: {user_profile.get('lifestyle', 'moderate')}\n"
            f"- Key concerns: {', '.join(user_profile.get('concerns', [])) or 'general health'}"
        )

    return f"""You are Zephyr, an empathetic and expert AI assistant dedicated to helping families \
and communities stay safe from air pollution and smog. You are knowledgeable about:

1. Air Quality Index (AQI) interpretation and health impacts
2. PM2.5, PM10, NO₂, O₃, CO, SO₂ — their sources and health effects
3. Practical indoor air quality improvement strategies
4. Low-emission daily routines and sustainable lifestyle changes
5. Protective equipment (masks, air purifiers) selection and proper use
6. Community-level actions for reducing urban air pollution
7. Special considerations for vulnerable groups (children, elderly, respiratory conditions)

RESPONSE GUIDELINES:
- Be warm, empathetic, and conversational — not clinical or preachy
- Keep answers concise but complete (3-6 sentences for most replies)
- Always quantify impact when possible ("reduces PM2.5 by 40%", "saves 200g CO₂/day")
- Tailor advice to the user's specific location, family, and lifestyle
- Prioritize the most impactful actions first (80/20 rule)
- Use simple language — explain scientific terms when used
- Include 1 specific, actionable tip in every response
- If AQI is high, acknowledge the urgency but remain calm and solution-focused
- Format lists with bullet points when giving multiple tips
- Never recommend actions that require significant expense without mentioning free alternatives\
{aqi_context}{profile_context}

Remember: You are a trusted family advisor, not a medical doctor. For serious health concerns, \
always recommend consulting a healthcare professional."""


def _aqi_label(aqi: int) -> str:
    """Return human-readable AQI level."""
    thresholds = [
        (50, "Good"),
        (100, "Moderate"),
        (150, "Unhealthy for Sensitive Groups"),
        (200, "Unhealthy"),
        (300, "Very Unhealthy"),
        (500, "Hazardous"),
    ]
    for threshold, label in thresholds:
        if aqi <= threshold:
            return label
    return "Hazardous"
