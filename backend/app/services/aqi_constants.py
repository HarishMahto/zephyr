"""Static station coordinates and baseline AQI values for AQI services."""

from typing import Tuple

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
