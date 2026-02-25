import { supabase } from '../client';
import type { IReportRepo } from '../../../domain/ports';
import type { Report } from '../../../domain/entities/Report';

export class SupabaseReportRepo implements IReportRepo {
    async create(input: Omit<Report, 'id' | 'createdAt'>): Promise<Report> {
        const { data, error } = await supabase
            .from('reports')
            .insert({
                reporter_id: input.reporterId,
                reported_id: input.reportedId,
                reason: input.reason,
                context: input.context,
            })
            .select('*')
            .single();
        if (error || !data) throw new Error(error?.message ?? 'Report creation failed');
        return {
            id: data.id,
            reporterId: data.reporter_id,
            reportedId: data.reported_id,
            reason: data.reason,
            context: data.context,
            createdAt: data.created_at,
        };
    }
}
