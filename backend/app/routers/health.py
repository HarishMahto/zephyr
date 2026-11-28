from fastapi import APIRouter

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check() -> dict:
    """Uptime health check endpoint."""
    return {"status": "healthy", "service": "zephyr-api", "version": "1.0.0"}
