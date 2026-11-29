"""Pydantic schemas for air quality, weather, UV, and heatmap endpoints."""

from pydantic import BaseModel
from typing import Optional, Dict, List


class PollutantData(BaseModel):
    pm25: Optional[float] = None
    pm10: Optional[float] = None
    no2: Optional[float] = None
    o3: Optional[float] = None
    co: Optional[float] = None
    so2: Optional[float] = None


class AQIForecast(BaseModel):
    date: str
    aqi: int


class WeatherData(BaseModel):
    temperature: float
    humidity: int
    windSpeed: float
    condition: str


class UVData(BaseModel):
    index: float
    maxIndex: float
    level: str


class HeatmapPoint(BaseModel):
    city: str
    lat: float
    lon: float
    aqi: int
    pm25: float
    pm10: float


class IndiaHeatmapResponse(BaseModel):
    timestamp: str
    source: str
    points: List[HeatmapPoint]


class AQIData(BaseModel):
    city: str
    aqi: int
    dominantPollutant: str
    timestamp: str
    pollutants: Dict[str, float]
    forecast: Optional[List[AQIForecast]] = None
    station: Optional[str] = None
    coordinates: Optional[Dict[str, float]] = None
    weather: Optional[WeatherData] = None
    uv: Optional[UVData] = None
