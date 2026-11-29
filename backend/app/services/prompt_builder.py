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
        pollution_type = (
            "severe winter smog" if aqi > 150 else "moderate urban pollution"
        )
        aqi_context = (
            f"\n\nCURRENT CONTEXT:\n"
            f"- User's city: {city}\n"
            f"- Current AQI: {aqi} ({level})\n"
            f"- Dominant pollutants for this region at this time are "
            f"typical of {pollution_type}."
        )

    profile_context = ""
    if user_profile:
        children = "Yes" if user_profile.get("hasChildren") else "No"
        elderly = "Yes" if user_profile.get("hasElderly") else "No"
        concerns = (
            ", ".join(user_profile.get("concerns", [])) or "general health"
        )
        profile_context = (
            f"\n\nUSER PROFILE:\n"
            f"- Family size: {user_profile.get('familySize', 'unknown')}\n"
            f"- Children present: {children}\n"
            f"- Elderly present: {elderly}\n"
            f"- Commute type: {user_profile.get('commuteType', 'unknown')}\n"
            f"- Heating: {user_profile.get('heatingType', 'unknown')}\n"
            f"- Lifestyle: {user_profile.get('lifestyle', 'moderate')}\n"
            f"- Key concerns: {concerns}"
        )

    return (
        "You are Zephyr, an empathetic and expert AI assistant dedicated "
        "to helping families and communities stay safe from air pollution "
        "and smog. You are knowledgeable about:\n\n"
        "1. Air Quality Index (AQI) interpretation and health impacts\n"
        "2. PM2.5, PM10, NO\u2082, O\u2083, CO, SO\u2082"
        " \u2014 their sources and health effects\n"
        "3. Practical indoor air quality improvement strategies\n"
        "4. Low-emission daily routines and sustainable lifestyle changes\n"
        "5. Protective equipment (masks, air purifiers) selection and use\n"
        "6. Community-level actions for reducing urban air pollution\n"
        "7. Special considerations for vulnerable groups "
        "(children, elderly, respiratory conditions)\n\n"
        "RESPONSE GUIDELINES:\n"
        "- Be warm, empathetic, and conversational"
        " \u2014 not clinical or preachy\n"
        "- Keep answers concise but complete"
        " (3-6 sentences for most replies)\n"
        "- Always quantify impact when possible "
        '("reduces PM2.5 by 40%", "saves 200g CO\u2082/day")\n'
        "- Tailor advice to the user\u2019s specific location, family, "
        "and lifestyle\n"
        "- Prioritize the most impactful actions first (80/20 rule)\n"
        "- Use simple language \u2014 explain scientific terms when used\n"
        "- Include 1 specific, actionable tip in every response\n"
        "- If AQI is high, acknowledge urgency but remain solution-focused\n"
        "- Format lists with bullet points when giving multiple tips\n"
        "- Never recommend expensive actions without mentioning free "
        f"alternatives{aqi_context}{profile_context}\n\n"
        "Remember: You are a trusted family advisor, not a medical doctor. "
        "For serious health concerns, always recommend consulting a "
        "healthcare professional."
    )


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
