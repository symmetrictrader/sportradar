import { supabase } from '../client';
import type { IMessageRepo } from '../../../domain/ports';
import type { Message } from '../../../domain/entities/Message';

function mapMessage(row: Record<string, unknown>): Message {
    return {
        id: row.id as string,
        matchId: row.match_id as string,
        senderId: row.sender_id as string,
        content: row.content as string,
        createdAt: row.created_at as string,
    };
}

export class SupabaseMessageRepo implements IMessageRepo {
    async getByMatch(matchId: string): Promise<Message[]> {
        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .eq('match_id', matchId)
            .order('created_at', { ascending: true });

        if (error) throw new Error(error.message);
        return (data ?? []).map(mapMessage);
    }

    async send(matchId: string, senderId: string, content: string): Promise<Message> {
        const { data, error } = await supabase
            .from('messages')
            .insert({ match_id: matchId, sender_id: senderId, content })
            .select('*')
            .single();
        if (error || !data) throw new Error(error?.message ?? 'Send message failed');
        return mapMessage(data);
    }

    onNewMessage(matchId: string, cb: (msg: Message) => void): () => void {
        const channel = supabase
            .channel(`messages:${matchId}`)
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter: `match_id=eq.${matchId}`,
                },
                (payload) => {
                    cb(mapMessage(payload.new as Record<string, unknown>));
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }
}
