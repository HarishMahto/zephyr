"""Vercel serverless bridge — imports FastAPI app."""
import sys
import os

sys.path.append(os.path.join(os.path.dirname(__file__), ".."))

from backend.app.main import app  # noqa: F401, E402

# Vercel expects `app` at module level
