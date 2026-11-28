from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.schemas.aqi import AQIData
from app.services.aqi_service import AQIService
from app.dependencies import get_aqi_service

router = APIRouter(tags=["AQI"])


@router.get("/aqi", response_model=AQIData)
def get_aqi(
    city: str = Query(..., min_length=1, max_length=100),
    aqi_service: AQIService = Depends(get_aqi_service),
) -> AQIData:
    """Fetch real-time AQI data for the given city."""
    try:
        return aqi_service.fetch(city)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Could not fetch AQI data: {str(exc)}",
        ) from exc
