import { supabase } from '../client';
import type { IRadarPort, RadarCandidate } from '../../../domain/ports';
import type { Location, RadarFilters, DistanceBucket } from '../../../domain/value-objects';

export class SupabaseRadarRepo implements IRadarPort {
    async search(location: Location, filters: RadarFilters): Promise<RadarCandidate[]> {
        const { data, error } = await supabase.rpc('search_radar', {
            p_lat: location.lat,
            p_lng: location.lng,
            p_radius_m: filters.radiusMeters,
            p_mode: filters.mode === 'all' ? null : filters.mode,
            p_goal: filters.goal === 'all' ? null : filters.goal,
            p_sport_id: filters.sportId,
            p_limit: 50,
        });

        if (error) throw new Error(error.message);

        return (data ?? []).map((r: Record<string, unknown>) => ({
            id: r.id as string,
            displayName: (r.display_name as string) ?? '',
            bio: (r.bio as string) ?? '',
            avatarUrl: (r.avatar_url as string) ?? null,
            mode: (r.mode as string) ?? 'amateur',
            goal: (r.goal as string) ?? 'social',
            ratingAvg: Number(r.rating_avg ?? 0),
            ratingCount: Number(r.rating_count ?? 0),
            baseCity: (r.base_city as string) ?? '',
            distanceBucket: (r.distance_bucket as DistanceBucket) ?? '<5km',
            sports: Array.isArray(r.sports)
                ? (r.sports as Record<string, unknown>[]).map((s) => ({
                    id: s.id as number,
                    name: s.name as string,
                    icon: s.icon as string,
                    level: s.level as number,
                    isPrimary: s.is_primary as boolean,
                }))
                : [],
        }));
    }

    async updateLocation(location: Location, city?: string): Promise<void> {
        const { error } = await supabase.rpc('update_my_location', {
            p_lat: location.lat,
            p_lng: location.lng,
            p_city: city ?? null,
        });
        if (error) throw new Error(error.message);
    }
}
