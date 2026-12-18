export const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3; // meters
  const toRad = (deg) => (deg * Math.PI) / 180;
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δφ = toRad(lat2 - lat1);
  const Δλ = toRad(lon2 - lon1);

  const a =
    Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const isWithinGeofence = (lat, lng) => {
  const instLat = Number(process.env.INSTITUTE_LAT);
  const instLng = Number(process.env.INSTITUTE_LNG);
  const radius = Number(process.env.GEOFENCE_RADIUS || '50');
  if (
    !Number.isFinite(instLat) ||
    !Number.isFinite(instLng) ||
    Math.abs(instLat) > 90 ||
    Math.abs(instLng) > 180 ||
    !Number.isFinite(radius) ||
    radius <= 0
  ) {
    throw new Error('Institute geofence coordinates and radius must be configured correctly');
  }

  const dist = haversineDistance(lat, lng, instLat, instLng);
  return { within: dist <= radius, distance: Math.round(dist), radius };
};