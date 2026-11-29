"""AQI, Weather, and UV data fetcher — WAQI primary, Open-Meteo fallback."""

import time
from datetime import datetime, timezone
from typing import Any, Optional, Tuple

import httpx

from app.config import settings
from app.schemas.aqi import (
    AQIData,
    HeatmapPoint,
    IndiaHeatmapResponse,
    UVData,
    WeatherData,
)
from app.services.aqi_constants import CITY_COORDS, INDIA_HEATMAP_STATIONS


def _uv_level(uv_index: float) -> str:
    """Map numeric UV index to WHO risk level label."""
    if uv_index < 3:
        return "Low"
    if uv_index < 6:
        return "Moderate"
    if uv_index < 8:
        return "High"
    if uv_index < 11:
        return "Very High"
    return "Extreme"


def _weather_condition(code: int) -> str:
    """Map WMO weather code to a human-readable condition string."""
    if code == 0:
        return "Clear Sky"
    if code in (1, 2, 3):
        return "Partly Cloudy"
    if code in (45, 48):
        return "Fog / Haze"
    if code in (51, 53, 55, 61, 63, 65, 80, 81, 82):
        return "Rain"
    if code in (95, 96, 99):
        return "Thunderstorm"
    return "Cloudy"


class AQIService:
    """Fetches and caches air quality, weather, UV, and India heatmap data."""

    WAQI_BASE = "https://api.waqi.info"
    OPEN_METEO_AQ_BASE = "https://air-quality-api.open-meteo.com/v1"
    OPEN_METEO_WEATHER_BASE = "https://api.open-meteo.com/v1"
    CACHE_TTL = 600  # 10 minutes

    def __init__(self) -> None:
        self._cache: dict[str, tuple[AQIData, float]] = {}
        self._heatmap_cache: Optional[tuple[IndiaHeatmapResponse, float]] = (
            None
        )

    @staticmethod
    def _http_get_json(url: str, timeout: int = 10) -> Any:
        """Perform an HTTP GET request and return parsed JSON."""
        with httpx.Client(timeout=timeout) as client:
            resp = client.get(url)
            resp.raise_for_status()
            return resp.json()

    @staticmethod
    def _http_post_json(
        url: str, payload: dict[str, Any], timeout: int = 10
    ) -> Any:
        """Perform an HTTP POST JSON request and return parsed JSON."""
        with httpx.Client(timeout=timeout) as client:
            resp = client.post(url, json=payload)
            resp.raise_for_status()
            return resp.json()

    def fetch_india_heatmap(self) -> IndiaHeatmapResponse:
        """Fetch live AQI across 24 Indian cities via Open-Meteo batch API."""
        if (
            self._heatmap_cache
            and (time.time() - self._heatmap_cache[1]) < self.CACHE_TTL
        ):
            return self._heatmap_cache[0]

        lats = ",".join(str(s[1]) for s in INDIA_HEATMAP_STATIONS)
        lons = ",".join(str(s[2]) for s in INDIA_HEATMAP_STATIONS)
        url = (
            f"{self.OPEN_METEO_AQ_BASE}/air-quality"
            f"?latitude={lats}&longitude={lons}"
            "&current=pm10,pm2_5,us_aqi"
        )
        points: list[HeatmapPoint] = []
        source = "open-meteo-live"

        try:
            body = self._http_get_json(url, timeout=10)
            items = body if isinstance(body, list) else [body]
            for idx, (city_name, lat, lon, fallback_aqi) in enumerate(
                INDIA_HEATMAP_STATIONS
            ):
                curr = (
                    items[idx].get("current", {}) if idx < len(items) else {}
                )
                aqi_val = int(curr.get("us_aqi") or fallback_aqi)
                pm25_val = float(curr.get("pm2_5") or round(aqi_val * 0.42, 1))
                pm10_val = float(curr.get("pm10") or round(aqi_val * 0.78, 1))
                points.append(
                    HeatmapPoint(
                        city=city_name,
                        lat=lat,
                        lon=lon,
                        aqi=aqi_val,
                        pm25=pm25_val,
                        pm10=pm10_val,
                    )
                )
        except Exception:
            source = "baseline-fallback"
            for city_name, lat, lon, fallback_aqi in INDIA_HEATMAP_STATIONS:
                points.append(
                    HeatmapPoint(
                        city=city_name,
                        lat=lat,
                        lon=lon,
                        aqi=fallback_aqi,
                        pm25=round(fallback_aqi * 0.42, 1),
                        pm10=round(fallback_aqi * 0.78, 1),
                    )
                )

        res = IndiaHeatmapResponse(
            timestamp=datetime.now(timezone.utc).isoformat(),
            source=source,
            points=points,
        )
        self._heatmap_cache = (res, time.time())
        return res

    def _cached(self, key: str) -> Optional[AQIData]:
        entry = self._cache.get(key.lower())
        if entry and (time.time() - entry[1]) < self.CACHE_TTL:
            return entry[0]
        return None

    def _store(self, key: str, data: AQIData) -> None:
        self._cache[key.lower()] = (data, time.time())

    def fetch(
        self,
        city: str,
        lat: Optional[float] = None,
        lon: Optional[float] = None,
    ) -> AQIData:
        """Fetch AQI, weather, and UV data for a city or coordinates."""
        cache_key = f"{city.lower()}_{lat}_{lon}"
        cached = self._cached(cache_key)
        if cached:
            return cached

        coords = (
            (lat, lon)
            if lat is not None and lon is not None
            else CITY_COORDS.get(city.lower(), (28.6139, 77.2090))
        )

        try:
            data = (
                self._fetch_google_aqi(city, coords)
                if settings.GOOGLE_MAPS_API_KEY
                else self._fetch_waqi(city, coords)
            )
        except Exception:
            data = self._fetch_open_meteo(city, coords)

        weather, uv = self._fetch_weather_uv(coords)
        data.weather = weather
        data.uv = uv
        if not data.coordinates:
            data.coordinates = {"lat": coords[0], "lon": coords[1]}

        self._store(cache_key, data)
        return data

    def _fetch_google_aqi(
        self, city: str, coords: Tuple[float, float]
    ) -> AQIData:
        """Fetch real-time AQI from Google Maps Platform Air Quality API."""
        url = (
            "https://airquality.googleapis.com/v1/currentConditions:lookup"
            f"?key={settings.GOOGLE_MAPS_API_KEY}"
        )
        payload = {
            "location": {"latitude": coords[0], "longitude": coords[1]},
            "extraComputations": ["POLLUTANT_CONCENTRATION", "LOCAL_AQI"],
        }
        body = self._http_post_json(url, payload, timeout=10)

        indexes = body.get("indexes", [])
        aqi_val = int(indexes[0].get("aqi", 100)) if indexes else 100
        dominant = (
            indexes[0].get("dominantPollutant", "pm25") if indexes else "pm25"
        )

        pollutants: dict[str, float] = {}
        for pol in body.get("pollutants", []):
            code = pol.get("code", "").lower()
            conc = pol.get("concentration", {}).get("value")
            if code and conc is not None:
                pollutants[code] = float(conc)

        return AQIData(
            city=city.title(),
            aqi=aqi_val,
            dominantPollutant=dominant,
            timestamp=datetime.now(timezone.utc).isoformat(),
            pollutants=pollutants,
            station="Google Air Quality API",
            coordinates={"lat": coords[0], "lon": coords[1]},
        )

    def _fetch_waqi(self, city: str, coords: Tuple[float, float]) -> AQIData:
        """Fetch real-time AQI from the WAQI API."""
        token = settings.WAQI_API_TOKEN
        url = (
            f"{self.WAQI_BASE}/feed/geo:{coords[0]};{coords[1]}/?token={token}"
            if city.lower() not in CITY_COORDS
            else f"{self.WAQI_BASE}/feed/{city}/?token={token}"
        )
        body = self._http_get_json(url, timeout=10)

        if body.get("status") != "ok":
            raise ValueError(f"WAQI error: {body.get('data', 'unknown')}")

        d = body["data"]
        iaqi = d.get("iaqi", {})

        pollutants: dict[str, float] = {}
        for k in ("pm25", "pm10", "no2", "o3", "co", "so2"):
            entry = iaqi.get(k)
            if entry:
                pollutants[k] = float(entry["v"])

        dominant = d.get(
            "dominentpol", list(pollutants.keys())[0] if pollutants else "pm25"
        )

        return AQIData(
            city=d.get("city", {}).get("name", city),
            aqi=int(d["aqi"]),
            dominantPollutant=dominant,
            timestamp=datetime.now(timezone.utc).isoformat(),
            pollutants=pollutants,
            station=d.get("city", {}).get("name"),
            coordinates={"lat": coords[0], "lon": coords[1]},
        )

    def _fetch_open_meteo(
        self, city: str, coords: Tuple[float, float]
    ) -> AQIData:
        """Fallback: hit Open-Meteo air quality API."""
        lat, lon = coords
        url = (
            f"{self.OPEN_METEO_AQ_BASE}/air-quality"
            f"?latitude={lat}&longitude={lon}"
            "&current=pm10,pm2_5,carbon_monoxide,"
            "nitrogen_dioxide,sulphur_dioxide,ozone,european_aqi"
        )
        body = self._http_get_json(url, timeout=10)

        current = body.get("current", {})
        aqi = current.get("european_aqi", 100)

        pollutants: dict[str, float] = {}
        field_map = {
            "pm2_5": "pm25",
            "pm10": "pm10",
            "nitrogen_dioxide": "no2",
            "ozone": "o3",
            "carbon_monoxide": "co",
            "sulphur_dioxide": "so2",
        }
        for api_key, schema_key in field_map.items():
            val = current.get(api_key)
            if val is not None:
                pollutants[schema_key] = float(val)

        return AQIData(
            city=city.title(),
            aqi=int(aqi),
            dominantPollutant="pm25",
            timestamp=datetime.now(timezone.utc).isoformat(),
            pollutants=pollutants,
            coordinates={"lat": lat, "lon": lon},
        )

    def _fetch_weather_uv(
        self, coords: Tuple[float, float]
    ) -> Tuple[Optional[WeatherData], Optional[UVData]]:
        """Fetch current weather & UV index from Open-Meteo (free, no key)."""
        lat, lon = coords
        url = (
            f"{self.OPEN_METEO_WEATHER_BASE}/forecast"
            f"?latitude={lat}&longitude={lon}"
            "&current=temperature_2m,relative_humidity_2m,"
            "wind_speed_10m,weather_code,uv_index"
            "&daily=uv_index_max&timezone=auto"
        )
        try:
            body = self._http_get_json(url, timeout=8)
            curr = body.get("current", {})
            daily = body.get("daily", {})
            uv_idx = float(curr.get("uv_index", 0.0))
            uv_max_list = daily.get("uv_index_max", [uv_idx])
            uv_max = float(uv_max_list[0]) if uv_max_list else uv_idx

            weather = WeatherData(
                temperature=float(curr.get("temperature_2m", 24.0)),
                humidity=int(curr.get("relative_humidity_2m", 55)),
                windSpeed=float(curr.get("wind_speed_10m", 8.0)),
                condition=_weather_condition(int(curr.get("weather_code", 0))),
            )
            uv = UVData(
                index=uv_idx,
                maxIndex=uv_max,
                level=_uv_level(uv_idx),
            )
            return weather, uv
        except Exception:
            return None, None
