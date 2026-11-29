"""AQI, Weather, and UV data fetcher — WAQI primary, Open-Meteo fallback."""

import httpx
import time
from datetime import datetime, timezone
from typing import Optional, Tuple

from app.config import settings
from app.schemas.aqi import (
    AQIData,
    WeatherData,
    UVData,
    HeatmapPoint,
    IndiaHeatmapResponse,
)

INDIA_HEATMAP_STATIONS: list[tuple[str, float, float, int]] = [
    ("Delhi", 28.6139, 77.2090, 186),
    ("Gurugram", 28.4595, 77.0266, 178),
    ("Noida", 28.5355, 77.3910, 182),
    ("Chandigarh", 30.7333, 76.7794, 124),
    ("Amritsar", 31.6340, 74.8723, 148),
    ("Jaipur", 26.9124, 75.7873, 142),
    ("Lucknow", 26.8467, 80.9462, 198),
    ("Kanpur", 26.4499, 80.3319, 194),
    ("Varanasi", 25.3176, 82.9739, 176),
    ("Patna", 25.5941, 85.1376, 192),
    ("Kolkata", 22.5726, 88.3639, 164),
    ("Guwahati", 26.1445, 91.7362, 118),
    ("Bhubaneswar", 20.2961, 85.8245, 96),
    ("Ahmedabad", 23.0225, 72.5714, 128),
    ("Surat", 21.1702, 72.8311, 108),
    ("Bhopal", 23.2599, 77.4126, 115),
    ("Nagpur", 21.1458, 79.0882, 102),
    ("Mumbai", 19.0760, 72.8777, 112),
    ("Pune", 18.5204, 73.8567, 92),
    ("Hyderabad", 17.3850, 78.4867, 84),
    ("Visakhapatnam", 17.6868, 83.2185, 78),
    ("Bengaluru", 12.9716, 77.5946, 58),
    ("Chennai", 13.0827, 80.2707, 64),
    ("Kochi", 9.9312, 76.2673, 48),
]

CITY_COORDS: dict[str, Tuple[float, float]] = {
    "delhi": (28.6139, 77.2090),
    "mumbai": (19.0760, 72.8777),
    "bengaluru": (12.9716, 77.5946),
    "bangalore": (12.9716, 77.5946),
    "kolkata": (22.5726, 88.3639),
    "chennai": (13.0827, 80.2707),
    "hyderabad": (17.3850, 78.4867),
    "pune": (18.5204, 73.8567),
    "jaipur": (26.9124, 75.7873),
    "lucknow": (26.8467, 80.9462),
    "ahmedabad": (23.0225, 72.5714),
    "beijing": (39.9042, 116.4074),
    "shanghai": (31.2304, 121.4737),
    "london": (51.5074, -0.1278),
    "new york": (40.7128, -74.0060),
    "paris": (48.8566, 2.3522),
}


def _uv_level(uv_index: float) -> str:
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
    WAQI_BASE = "https://api.waqi.info"
    OPEN_METEO_AQ_BASE = "https://air-quality-api.open-meteo.com/v1"
    OPEN_METEO_WEATHER_BASE = "https://api.open-meteo.com/v1"
    CACHE_TTL = 600  # 10 minutes

    def __init__(self) -> None:
        self._cache: dict[str, tuple[AQIData, float]] = {}
        self._heatmap_cache: Optional[tuple[IndiaHeatmapResponse, float]] = None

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
            with httpx.Client(timeout=10) as client:
                resp = client.get(url)
                resp.raise_for_status()
                body = resp.json()

            items = body if isinstance(body, list) else [body]
            for idx, (city_name, lat, lon, fallback_aqi) in enumerate(
                INDIA_HEATMAP_STATIONS
            ):
                curr = items[idx].get("current", {}) if idx < len(items) else {}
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

    def _fetch_google_aqi(self, city: str, coords: Tuple[float, float]) -> AQIData:
        """Fetch real-time AQI from Google Maps Platform Air Quality API."""
        url = (
            "https://airquality.googleapis.com/v1/currentConditions:lookup"
            f"?key={settings.GOOGLE_MAPS_API_KEY}"
        )
        payload = {
            "location": {"latitude": coords[0], "longitude": coords[1]},
            "extraComputations": ["POLLUTANT_CONCENTRATION", "LOCAL_AQI"],
        }
        with httpx.Client(timeout=10) as client:
            resp = client.post(url, json=payload)
            resp.raise_for_status()
            body = resp.json()

        indexes = body.get("indexes", [])
        aqi_val = int(indexes[0].get("aqi", 100)) if indexes else 100
        dominant = indexes[0].get("dominantPollutant", "pm25") if indexes else "pm25"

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
        token = settings.WAQI_API_TOKEN
        url = (
            f"{self.WAQI_BASE}/feed/geo:{coords[0]};{coords[1]}/?token={token}"
            if city.lower() not in CITY_COORDS
            else f"{self.WAQI_BASE}/feed/{city}/?token={token}"
        )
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

    def _fetch_open_meteo(self, city: str, coords: Tuple[float, float]) -> AQIData:
        """Fallback: hit Open-Meteo air quality API."""
        lat, lon = coords
        url = (
            f"{self.OPEN_METEO_AQ_BASE}/air-quality"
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
            with httpx.Client(timeout=8) as client:
                resp = client.get(url)
                resp.raise_for_status()
                body = resp.json()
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
