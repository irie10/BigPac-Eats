
// utils/locationUtils.ts

/**
 * Calculates the distance between two geographical points using the Haversine formula.
 * @param lat1 Latitude of point 1
 * @param lon1 Longitude of point 1
 * @param lat2 Latitude of point 2
 * @param lon2 Longitude of point 2
 * @returns Distance in miles.
 */
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3958.8; // Radius of Earth in miles

  const toRadians = (deg: number) => deg * (Math.PI / 180);

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Distance in miles
}

/**
 * [SIMPLIFIED FOR SANDBOX]
 * Determines a country code (US, UK, CA, EU, AU, NZ, JP, ROW) based on given latitude and longitude.
 * In a real application, a robust reverse geocoding API would be used.
 * @param latitude The latitude of the location.
 * @param longitude The longitude of the location.
 * @returns A string representing the detected country code (e.g., 'US', 'UK', 'CA', 'EU', 'AU', 'NZ', 'JP', 'ROW').
 */
export function getCountryFromCoordinates(latitude: number, longitude: number): string {
  // Simplified boundaries for demonstration purposes.
  // In a real app, integrate with a proper reverse geocoding service (e.g., Google Geocoding API).

  // USA boundaries (approximate)
  const isUS = latitude > 24 && latitude < 49 && longitude > -125 && longitude < -66;
  if (isUS) return 'US';

  // UK boundaries (approximate)
  const isUK = latitude > 49 && latitude < 61 && longitude > -9 && longitude < 2;
  if (isUK) return 'UK';

  // Canada boundaries (approximate)
  const isCA = latitude > 41 && latitude < 84 && longitude > -141 && longitude < -52;
  if (isCA) return 'CA';

  // Australia boundaries (approximate)
  const isAU = latitude > -44 && latitude < -10 && longitude > 112 && longitude < 155;
  if (isAU) return 'AU';

  // New Zealand boundaries (approximate)
  const isNZ = latitude > -48 && latitude < -33 && longitude > 166 && longitude < 179;
  if (isNZ) return 'NZ';

  // Japan boundaries (approximate)
  const isJP = latitude > 20 && latitude < 46 && longitude > 122 && longitude < 154;
  if (isJP) return 'JP';
  
  // EU (very rough approximation for some central European countries)
  // This is highly generalized and would need specific country polygon data for accuracy
  const isEU = latitude > 35 && latitude < 71 && longitude > -10 && longitude < 35;
  if (isEU) return 'EU';

  // Default for anything else
  return 'ROW'; // Rest of World
}
