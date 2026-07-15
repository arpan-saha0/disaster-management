from datetime import datetime, timezone
import requests

from app.schemas.earthquake import EarthquakeItem, EarthquakeListResponse

USGS_SUMMARY_FEED = (
    "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson"
)


def _magnitude_to_severity(mag):
    if mag is None:
        return "Unknown"
    if mag < 3:
        return "Minor"
    elif mag < 5:
        return "Light"
    elif mag < 6:
        return "Moderate"
    elif mag < 7:
        return "Strong"
    else:
        return "Major"


def fetch_recent_earthquakes(min_magnitude: float = 0.0, limit: int = 50) -> EarthquakeListResponse:
    response = requests.get(USGS_SUMMARY_FEED, timeout=10)
    response.raise_for_status()
    data = response.json()

    earthquakes = []
    for feature in data.get("features", []):
        props = feature.get("properties", {})
        geom = feature.get("geometry", {})
        coords = geom.get("coordinates", [None, None, None])

        mag = props.get("mag")
        if mag is not None and mag < min_magnitude:
            continue

        time_ms = props.get("time")
        time_str = (
            datetime.fromtimestamp(time_ms / 1000, tz=timezone.utc).isoformat()
            if time_ms
            else ""
        )

        earthquakes.append(
            EarthquakeItem(
                id=feature.get("id", ""),
                place=props.get("place") or "Unknown location",
                magnitude=mag,
                depth_km=coords[2] if len(coords) > 2 else None,
                time=time_str,
                latitude=coords[1] if len(coords) > 1 else 0.0,
                longitude=coords[0] if len(coords) > 0 else 0.0,
                url=props.get("url", ""),
                severity=_magnitude_to_severity(mag),
            )
        )

    earthquakes.sort(key=lambda e: e.time, reverse=True)
    earthquakes = earthquakes[:limit]

    return EarthquakeListResponse(count=len(earthquakes), earthquakes=earthquakes)
