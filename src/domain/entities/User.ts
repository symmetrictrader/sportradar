export type UserMode = 'amateur' | 'pro';
export type UserGoal = 'social' | 'training' | 'competition';

export interface User {
    id: string;
    displayName: string;
    bio: string;
    avatarUrl: string | null;
    mode: UserMode;
    goal: UserGoal;
    availability: Record<string, unknown>;
    baseCity: string;
    isVisible: boolean;
    ghostMode: boolean;
    ratingAvg: number;
    ratingCount: number;
    proStats: Record<string, unknown>;
    createdAt: string;
    updatedAt: string;
    sports: UserSport[];
}

export interface UserSport {
    sportId: number;
    name: string;
    icon: string;
    level: number;
    isPrimary: boolean;
}
