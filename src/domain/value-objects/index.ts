export type DistanceBucket = '<5km' | '5-15km' | '15-30km' | '30km+';

export interface Location {
    lat: number;
    lng: number;
}

export type RadarMode = 'all' | 'amateur' | 'pro';
export type RadarGoal = 'all' | 'social' | 'training' | 'competition';

export interface RadarFilters {
    mode: RadarMode;
    goal: RadarGoal;
    sportId: number | null;
    radiusMeters: number;
}

export const DEFAULT_RADAR_FILTERS: RadarFilters = {
    mode: 'all',
    goal: 'all',
    sportId: null,
    radiusMeters: 15_000,
};

export interface Availability {
    [day: string]: { from: string; to: string }[];
}
