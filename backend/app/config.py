"""Environment-driven application configuration settings."""

from typing import List
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Pydantic settings loaded from environment variables or .env."""

    GEMINI_API_KEY: str = ""
    WAQI_API_TOKEN: str = ""
    GOOGLE_MAPS_API_KEY: str = ""
    FRONTEND_URL: str = "http://localhost:5173"
    ENVIRONMENT: str = "development"
    RATE_LIMIT_PER_MINUTE: int = 10

    @property
    def ALLOWED_ORIGINS(self) -> List[str]:
        """Return CORS allowed origins for current runtime environment."""
        origins = [self.FRONTEND_URL]
        if self.ENVIRONMENT == "development":
            origins += ["http://localhost:5173", "http://localhost:3000"]
        return origins

    model_config = {"env_file": ".env", "extra": "ignore"}


settings = Settings()
