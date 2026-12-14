export function calcDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

export function minutesAgo(timestamp: number): string {
  const mins = Math.round((Date.now() - timestamp) / 60000);
  if (mins < 1) return 'az önce';
  if (mins < 60) return `${mins} dk önce`;
  const hours = Math.round(mins / 60);
  return `${hours} sa önce`;
}

/**
 * Haritada gösterilecek YAKLAŞIK konum: gerçek konumdan 250–450 m uzakta,
 * ilan kimliğine göre hep aynı yöne kaydırılmış bir nokta. Böylece herkesin
 * gördüğü haritada kimsenin tam yeri görünmez; yardımcı, "Ara" ile kişiye
 * ulaşıp tam adresi öğrenir. Mesafe hesapları gerçek konumla yapılır.
 */
export function approximateLocation(id: string, loc: { lat: number; lng: number }): { lat: number; lng: number } {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const u = h >>> 0;
  const angle = ((u % 3600) / 3600) * 2 * Math.PI;
  const meters = 250 + ((u >>> 12) % 200);
  const dLat = (meters * Math.cos(angle)) / 111320;
  const dLng = (meters * Math.sin(angle)) / (111320 * Math.cos((loc.lat * Math.PI) / 180));
  return { lat: loc.lat + dLat, lng: loc.lng + dLng };
}
