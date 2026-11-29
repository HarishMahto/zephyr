"""Tests for the prompt builder service."""

from app.services.prompt_builder import build_system_prompt, _aqi_label


def test_basic_prompt_has_key_elements():
    """Basic prompt includes Zephyr persona."""
    prompt = build_system_prompt()
    assert "Zephyr" in prompt
    assert "air pollution" in prompt
    assert "RESPONSE GUIDELINES" in prompt


def test_prompt_includes_aqi_context():
    """Prompt includes AQI context when city and AQI provided."""
    prompt = build_system_prompt(city="Delhi", aqi=200)
    assert "Delhi" in prompt
    assert "200" in prompt
    assert "CURRENT CONTEXT" in prompt


def test_prompt_includes_profile():
    """Prompt includes user profile when provided."""
    profile = {
        "familySize": 4,
        "hasChildren": True,
        "hasElderly": False,
        "commuteType": "car",
        "heatingType": "gas",
        "lifestyle": "active",
        "concerns": ["health"],
    }
    prompt = build_system_prompt(city="Mumbai", aqi=100, user_profile=profile)
    assert "USER PROFILE" in prompt
    assert "car" in prompt
    assert "health" in prompt


def test_prompt_no_city_no_context():
    """Prompt without city/AQI has no CURRENT CONTEXT section."""
    prompt = build_system_prompt()
    assert "CURRENT CONTEXT" not in prompt


def test_aqi_label_good():
    assert _aqi_label(30) == "Good"


def test_aqi_label_moderate():
    assert _aqi_label(80) == "Moderate"


def test_aqi_label_unhealthy_sensitive():
    assert _aqi_label(130) == "Unhealthy for Sensitive Groups"


def test_aqi_label_unhealthy():
    assert _aqi_label(180) == "Unhealthy"


def test_aqi_label_very_unhealthy():
    assert _aqi_label(250) == "Very Unhealthy"


def test_aqi_label_hazardous():
    assert _aqi_label(400) == "Hazardous"


def test_aqi_label_extreme():
    assert _aqi_label(600) == "Hazardous"


def test_severe_smog_context():
    """AQI > 150 triggers winter smog language."""
    prompt = build_system_prompt(city="Delhi", aqi=250)
    assert "severe winter smog" in prompt


def test_moderate_pollution_context():
    """AQI <= 150 triggers moderate pollution language."""
    prompt = build_system_prompt(city="Delhi", aqi=100)
    assert "moderate urban pollution" in prompt
