const EARTH_RADIUS_METERS = 6371000;

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function getDistanceInMeters(a, b) {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.sqrt(h));
}

export function getNearestHighlight(location, highlights) {
  let nearest = null;
  for (const highlight of highlights) {
    const meters = getDistanceInMeters(location, highlight);
    if (nearest === null || meters < nearest.meters) {
      nearest = { highlight, meters };
    }
  }
  return nearest;
}

const IN_RADIUS_METERS = 300;

export function formatNearby({ name }, meters) {
  if (meters < IN_RADIUS_METERS) return `in ${name}`;
  if (meters < 1000) return `${Math.floor(meters / 10) * 10} m to ${name}`;
  return `${(meters / 1000).toFixed(1)} km to ${name}`;
}
