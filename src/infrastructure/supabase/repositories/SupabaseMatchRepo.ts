import { supabase } from '../client';
import type { IMatchRepo } from '../../../domain/ports';
import type { Match, MatchStatus } from '../../../domain/entities/Match';

function mapMatch(row: Record<string, unknown>): Match {
    return {
        id: row.id as string,
        requesterId: row.requester_id as string,
        receiverId: row.receiver_id as string,
        status: row.status as MatchStatus,
        createdAt: row.created_at as string,
        acceptedAt: (row.accepted_at as string) ?? null,
    };
}

export class SupabaseMatchRepo implements IMatchRepo {
    async getByUser(userId: string): Promise<Match[]> {
        const { data, error } = await supabase
            .from('matches')
            .select('*')
            .or(`requester_id.eq.${userId},receiver_id.eq.${userId}`)
            .order('created_at', { ascending: false });

        if (error) throw new Error(error.message);
        return (data ?? []).map(mapMatch);
    }

    async getById(id: string): Promise<Match | null> {
        const { data, error } = await supabase
            .from('matches')
            .select('*')
            .eq('id', id)
            .single();
        if (error || !data) return null;
        return mapMatch(data);
    }

    async create(requesterId: string, receiverId: string): Promise<Match> {
        const { data, error } = await supabase
            .from('matches')
            .insert({ requester_id: requesterId, receiver_id: receiverId })
            .select('*')
            .single();
        if (error || !data) throw new Error(error?.message ?? 'Match creation failed');
        return mapMatch(data);
    }

    async updateStatus(matchId: string, status: MatchStatus): Promise<Match> {
        const payload: Record<string, unknown> = { status };
        if (status === 'accepted') payload.accepted_at = new Date().toISOString();

        const { data, error } = await supabase
            .from('matches')
            .update(payload)
            .eq('id', matchId)
            .select('*')
            .single();
        if (error || !data) throw new Error(error?.message ?? 'Match update failed');
        return mapMatch(data);
    }
}
