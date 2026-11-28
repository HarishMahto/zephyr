from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.schemas.aqi import AQIData, IndiaHeatmapResponse
from app.services.aqi_service import AQIService
from app.dependencies import get_aqi_service

router = APIRouter(tags=["AQI"])


@router.get("/aqi/india-heatmap", response_model=IndiaHeatmapResponse)
def get_india_heatmap(
    aqi_service: AQIService = Depends(get_aqi_service),
) -> IndiaHeatmapResponse:
    """Fetch live AQI heatmap points across 24 Indian cities."""
    return aqi_service.fetch_india_heatmap()


@router.get("/aqi", response_model=AQIData)
def get_aqi(
    city: str = Query(..., min_length=1, max_length=100),
    lat: Optional[float] = Query(None, ge=-90, le=90),
    lon: Optional[float] = Query(None, ge=-180, le=180),
    aqi_service: AQIService = Depends(get_aqi_service),
) -> AQIData:
    """Fetch real-time AQI, weather, and UV data for the given city/coordinates."""
    try:
        return aqi_service.fetch(city, lat=lat, lon=lon)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Could not fetch AQI data: {str(exc)}",
        ) from exc
