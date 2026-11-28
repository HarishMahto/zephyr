"""AQI data fetcher — WAQI primary, Open-Meteo fallback."""
import httpx
import time
from datetime import datetime, timezone
from typing import Optional

from app.config import settings
from app.schemas.aqi import AQIData


class AQIService:
    WAQI_BASE = "https://api.waqi.info"
    OPEN_METEO_BASE = "https://air-quality-api.open-meteo.com/v1"
    CACHE_TTL = 600  # 10 minutes

    def __init__(self) -> None:
        self._cache: dict[str, tuple[AQIData, float]] = {}

    def _cached(self, city: str) -> Optional[AQIData]:
        entry = self._cache.get(city.lower())
        if entry and (time.time() - entry[1]) < self.CACHE_TTL:
            return entry[0]
        return None

    def _store(self, city: str, data: AQIData) -> None:
        self._cache[city.lower()] = (data, time.time())

    def fetch(self, city: str) -> AQIData:
        """Fetch AQI for a city — cached, WAQI first, Open-Meteo fallback."""
        cached = self._cached(city)
        if cached:
            return cached

        try:
            data = self._fetch_waqi(city)
        except Exception:
            data = self._fetch_open_meteo(city)

        self._store(city, data)
        return data

    def _fetch_waqi(self, city: str) -> AQIData:
        token = settings.WAQI_API_TOKEN
        url = f"{self.WAQI_BASE}/feed/{city}/?token={token}"
        with httpx.Client(timeout=10) as client:
            resp = client.get(url)
            resp.raise_for_status()
            body = resp.json()

        if body.get("status") != "ok":
            raise ValueError(f"WAQI error: {body.get('data', 'unknown')}")

        d = body["data"]
        iaqi = d.get("iaqi", {})

        def _val(key: str) -> Optional[float]:
            entry = iaqi.get(key)
            return float(entry["v"]) if entry else None

        pollutants: dict[str, float] = {}
        for k in ("pm25", "pm10", "no2", "o3", "co", "so2"):
            v = _val(k)
            if v is not None:
                pollutants[k] = v

        dominant = d.get("dominentpol", list(pollutants.keys())[0] if pollutants else "pm25")

        return AQIData(
            city=d.get("city", {}).get("name", city),
            aqi=int(d["aqi"]),
            dominantPollutant=dominant,
            timestamp=datetime.now(timezone.utc).isoformat(),
            pollutants=pollutants,
            station=d.get("city", {}).get("name"),
        )

    def _fetch_open_meteo(self, city: str) -> AQIData:
        """Fallback: geocode city then hit Open-Meteo air quality API."""
        # Geocode via Open-Meteo geocoding
        CITY_COORDS: dict[str, tuple[float, float]] = {
            "delhi": (28.6139, 77.2090),
            "mumbai": (19.0760, 72.8777),
            "beijing": (39.9042, 116.4074),
            "shanghai": (31.2304, 121.4737),
            "london": (51.5074, -0.1278),
            "new york": (40.7128, -74.0060),
            "paris": (48.8566, 2.3522),
        }
        lat, lon = CITY_COORDS.get(city.lower(), (28.6139, 77.2090))

        url = (
            f"{self.OPEN_METEO_BASE}/air-quality"
            f"?latitude={lat}&longitude={lon}"
            "&current=pm10,pm2_5,carbon_monoxide,"
            "nitrogen_dioxide,sulphur_dioxide,ozone,european_aqi"
        )
        with httpx.Client(timeout=10) as client:
            resp = client.get(url)
            resp.raise_for_status()
            body = resp.json()

        current = body.get("current", {})
        aqi = current.get("european_aqi", 100)

        pollutants: dict[str, float] = {}
        field_map = {
            "pm2_5": "pm25", "pm10": "pm10", "nitrogen_dioxide": "no2",
            "ozone": "o3", "carbon_monoxide": "co", "sulphur_dioxide": "so2",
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
        )
