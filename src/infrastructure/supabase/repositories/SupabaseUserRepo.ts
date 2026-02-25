import { supabase } from '../client';
import type { IUserRepo } from '../../../domain/ports';
import type { User, UserSport } from '../../../domain/entities/User';

function mapProfile(row: Record<string, unknown>, sports: UserSport[] = []): User {
    return {
        id: row.id as string,
        displayName: (row.display_name as string) ?? '',
        bio: (row.bio as string) ?? '',
        avatarUrl: (row.avatar_url as string) ?? null,
        mode: (row.mode as User['mode']) ?? 'amateur',
        goal: (row.goal as User['goal']) ?? 'social',
        availability: (row.availability as Record<string, unknown>) ?? {},
        baseCity: (row.base_city as string) ?? '',
        isVisible: (row.is_visible as boolean) ?? true,
        ghostMode: (row.ghost_mode as boolean) ?? false,
        ratingAvg: Number(row.rating_avg ?? 0),
        ratingCount: Number(row.rating_count ?? 0),
        proStats: (row.pro_stats as Record<string, unknown>) ?? {},
        createdAt: (row.created_at as string) ?? '',
        updatedAt: (row.updated_at as string) ?? '',
        sports,
    };
}

export class SupabaseUserRepo implements IUserRepo {
    async getById(id: string): Promise<User | null> {
        const { data: profile, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', id)
            .single();
        if (error || !profile) return null;

        const { data: sportRows } = await supabase
            .from('profile_sports')
            .select('sport_id, is_primary, level, sports(name, icon)')
            .eq('profile_id', id);

        const sports: UserSport[] = (sportRows ?? []).map((r: Record<string, unknown>) => {
            const s = r.sports as Record<string, unknown> | null;
            return {
                sportId: r.sport_id as number,
                name: (s?.name as string) ?? '',
                icon: (s?.icon as string) ?? '',
                level: r.level as number,
                isPrimary: r.is_primary as boolean,
            };
        });

        return mapProfile(profile, sports);
    }

    async update(id: string, data: Partial<Pick<User, 'displayName' | 'bio' | 'avatarUrl' | 'mode' | 'goal' | 'availability' | 'baseCity' | 'isVisible' | 'ghostMode' | 'proStats'>>): Promise<User> {
        const payload: Record<string, unknown> = {};
        if (data.displayName !== undefined) payload.display_name = data.displayName;
        if (data.bio !== undefined) payload.bio = data.bio;
        if (data.avatarUrl !== undefined) payload.avatar_url = data.avatarUrl;
        if (data.mode !== undefined) payload.mode = data.mode;
        if (data.goal !== undefined) payload.goal = data.goal;
        if (data.availability !== undefined) payload.availability = data.availability;
        if (data.baseCity !== undefined) payload.base_city = data.baseCity;
        if (data.isVisible !== undefined) payload.is_visible = data.isVisible;
        if (data.ghostMode !== undefined) payload.ghost_mode = data.ghostMode;
        if (data.proStats !== undefined) payload.pro_stats = data.proStats;

        const { data: row, error } = await supabase
            .from('profiles')
            .update(payload)
            .eq('id', id)
            .select('*')
            .single();
        if (error || !row) throw new Error(error?.message ?? 'Profile update failed');
        return mapProfile(row);
    }

    async updateSports(userId: string, sports: Omit<UserSport, 'name' | 'icon'>[]): Promise<void> {
        // Delete existing
        await supabase.from('profile_sports').delete().eq('profile_id', userId);

        if (sports.length === 0) return;

        const rows = sports.map((s) => ({
            profile_id: userId,
            sport_id: s.sportId,
            is_primary: s.isPrimary,
            level: s.level,
        }));

        const { error } = await supabase.from('profile_sports').insert(rows);
        if (error) throw new Error(error.message);
    }
}
