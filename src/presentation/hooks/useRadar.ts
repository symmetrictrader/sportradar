import { useState, useEffect, useCallback, useRef } from 'react';
import type { RadarCandidate } from '../../domain/ports';
import type { Location, RadarFilters } from '../../domain/value-objects';
import { DEFAULT_RADAR_FILTERS } from '../../domain/value-objects';
import { searchRadar, updateLocation, geocoding } from '../../composition-root';

interface UseRadarReturn {
    candidates: RadarCandidate[];
    filters: RadarFilters;
    setFilters: (f: RadarFilters) => void;
    location: Location | null;
    city: string;
    loading: boolean;
    error: string | null;
    refresh: () => void;
}

export function useRadar(): UseRadarReturn {
    const [candidates, setCandidates] = useState<RadarCandidate[]>([]);
    const [filters, setFilters] = useState<RadarFilters>(DEFAULT_RADAR_FILTERS);
    const [location, setLocation] = useState<Location | null>(null);
    const [city, setCity] = useState('');
    const hasGeo = 'geolocation' in navigator;
    const [loading, setLoading] = useState(hasGeo);
    const [error, setError] = useState<string | null>(hasGeo ? null : 'Geolocation is not supported');
    const watchIdRef = useRef<number | null>(null);

    // Get user location
    useEffect(() => {
        if (!('geolocation' in navigator)) {
            return;
        }

        const onSuccess = async (pos: GeolocationPosition) => {
            const loc: Location = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            setLocation(loc);
            setError(null);

            try {
                const cityName = await geocoding.reverseGeocode(loc);
                setCity(cityName);
                await updateLocation.execute(loc, cityName);
            } catch {
                // Non-critical — location update still works without city name
            }
        };

        const onError = (err: GeolocationPositionError) => {
            setError(`Location error: ${err.message}`);
            setLoading(false);
        };

        navigator.geolocation.getCurrentPosition(onSuccess, onError, {
            enableHighAccuracy: true,
            timeout: 10_000,
            maximumAge: 60_000,
        });

        watchIdRef.current = navigator.geolocation.watchPosition(onSuccess, onError, {
            enableHighAccuracy: false,
            timeout: 30_000,
            maximumAge: 120_000,
        });

        return () => {
            if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
            }
        };
    }, []);

    // Search when location or filters change
    useEffect(() => {
        if (!location) return;

        let cancelled = false;

        searchRadar.execute(location, filters)
            .then((results) => {
                if (!cancelled) {
                    setCandidates(results);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err.message);
                    setLoading(false);
                }
            });

        return () => { cancelled = true; };
    }, [location, filters]);

    const refresh = useCallback(() => {
        if (!location) return;
        setLoading(true);
        searchRadar.execute(location, filters)
            .then(setCandidates)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [location, filters]);

    return { candidates, filters, setFilters, location, city, loading, error, refresh };
}
