import { supabase } from '../client';
import type { IBlockRepo } from '../../../domain/ports';
import type { Block } from '../../../domain/entities/Block';

function mapBlock(row: Record<string, unknown>): Block {
    return {
        id: row.id as string,
        blockerId: row.blocker_id as string,
        blockedId: row.blocked_id as string,
        createdAt: row.created_at as string,
    };
}

export class SupabaseBlockRepo implements IBlockRepo {
    async getByUser(userId: string): Promise<Block[]> {
        const { data, error } = await supabase
            .from('blocks')
            .select('*')
            .eq('blocker_id', userId);
        if (error) throw new Error(error.message);
        return (data ?? []).map(mapBlock);
    }

    async block(blockerId: string, blockedId: string): Promise<Block> {
        const { data, error } = await supabase
            .from('blocks')
            .insert({ blocker_id: blockerId, blocked_id: blockedId })
            .select('*')
            .single();
        if (error || !data) throw new Error(error?.message ?? 'Block failed');
        return mapBlock(data);
    }

    async unblock(blockerId: string, blockedId: string): Promise<void> {
        const { error } = await supabase
            .from('blocks')
            .delete()
            .eq('blocker_id', blockerId)
            .eq('blocked_id', blockedId);
        if (error) throw new Error(error.message);
    }
}
