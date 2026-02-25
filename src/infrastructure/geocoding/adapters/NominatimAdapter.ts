import type { IGeocodingPort } from '../../../domain/ports';
import type { Location } from '../../../domain/value-objects';

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/reverse';

// Simple in-memory cache to respect the 1 req/sec rate limit
const cache = new Map<string, { city: string; ts: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 min
let lastRequestTs = 0;

export class NominatimAdapter implements IGeocodingPort {
    async reverseGeocode(location: Location): Promise<string> {
        const key = `${location.lat.toFixed(3)},${location.lng.toFixed(3)}`;
        const cached = cache.get(key);
        if (cached && Date.now() - cached.ts < CACHE_TTL) return cached.city;

        // Rate limit: 1 req/sec
        const now = Date.now();
        const wait = Math.max(0, 1000 - (now - lastRequestTs));
        if (wait > 0) await new Promise((r) => setTimeout(r, wait));
        lastRequestTs = Date.now();

        const params = new URLSearchParams({
            lat: String(location.lat),
            lon: String(location.lng),
            format: 'json',
            addressdetails: '1',
            zoom: '10',
        });

        try {
            const res = await fetch(`${NOMINATIM_URL}?${params}`, {
                headers: { 'User-Agent': 'SportRadar/1.0' },
            });
            if (!res.ok) return '';
            const data = await res.json();
            const city = data.address?.city || data.address?.town || data.address?.village || data.address?.municipality || '';
            cache.set(key, { city, ts: Date.now() });
            return city;
        } catch {
            return '';
        }
    }
}
