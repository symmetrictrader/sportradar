import { supabase } from '../client';
import type { ISportRepo } from '../../../domain/ports';
import type { Sport } from '../../../domain/entities/Sport';

export class SupabaseSportRepo implements ISportRepo {
    async getAll(): Promise<Sport[]> {
        const { data, error } = await supabase
            .from('sports')
            .select('*')
            .order('category')
            .order('name');

        if (error) throw new Error(error.message);
        return (data ?? []).map((r: Record<string, unknown>) => ({
            id: r.id as number,
            name: r.name as string,
            icon: (r.icon as string) ?? '⚽',
            category: (r.category as string) ?? 'other',
        }));
    }
}
