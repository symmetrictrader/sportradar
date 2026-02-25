import { supabase } from '../client';
import type { IRatingRepo } from '../../../domain/ports';
import type { Rating } from '../../../domain/entities/Rating';

function mapRating(row: Record<string, unknown>): Rating {
    return {
        id: row.id as string,
        matchId: row.match_id as string,
        raterId: row.rater_id as string,
        ratedId: row.rated_id as string,
        stars: row.stars as number,
        comment: (row.comment as string) ?? '',
        isVisible: (row.is_visible as boolean) ?? false,
        createdAt: row.created_at as string,
    };
}

export class SupabaseRatingRepo implements IRatingRepo {
    async getByMatch(matchId: string): Promise<Rating[]> {
        const { data, error } = await supabase
            .from('ratings')
            .select('*')
            .eq('match_id', matchId);

        if (error) throw new Error(error.message);
        return (data ?? []).map(mapRating);
    }

    async create(input: Omit<Rating, 'id' | 'isVisible' | 'createdAt'>): Promise<Rating> {
        const { data, error } = await supabase
            .from('ratings')
            .insert({
                match_id: input.matchId,
                rater_id: input.raterId,
                rated_id: input.ratedId,
                stars: input.stars,
                comment: input.comment,
            })
            .select('*')
            .single();
        if (error || !data) throw new Error(error?.message ?? 'Rating creation failed');
        return mapRating(data);
    }
}
