import { useState, useEffect, useCallback } from 'react';
import type { Match } from '../../domain/entities/Match';
import type { Message } from '../../domain/entities/Message';
import { getMatches, createMatch, updateMatchStatus, getMessages, sendMessage, messageRepo } from '../../composition-root';
import { useAuthContext } from '../state/AuthContext';

export function useMatches() {
    const { user } = useAuthContext();
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);

    const refresh = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const m = await getMatches.execute(user.id);
            setMatches(m);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => { refresh(); }, [refresh]);

    const requestMatch = useCallback(async (receiverId: string) => {
        if (!user) return;
        const match = await createMatch.execute(user.id, receiverId);
        setMatches((prev) => [match, ...prev]);
        return match;
    }, [user]);

    const acceptMatch = useCallback(async (matchId: string) => {
        const match = await updateMatchStatus.execute(matchId, 'accepted');
        setMatches((prev) => prev.map((m) => (m.id === matchId ? match : m)));
        return match;
    }, []);

    const declineMatch = useCallback(async (matchId: string) => {
        const match = await updateMatchStatus.execute(matchId, 'declined');
        setMatches((prev) => prev.map((m) => (m.id === matchId ? match : m)));
        return match;
    }, []);

    return { matches, loading, refresh, requestMatch, acceptMatch, declineMatch };
}

export function useChat(matchId: string) {
    const { user } = useAuthContext();
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        getMessages.execute(matchId).then((msgs) => {
            if (!cancelled) {
                setMessages(msgs);
                setLoading(false);
            }
        });

        // Realtime subscription
        const unsubscribe = messageRepo.onNewMessage(matchId, (msg) => {
            setMessages((prev) => {
                if (prev.some((m) => m.id === msg.id)) return prev;
                return [...prev, msg];
            });
        });

        return () => {
            cancelled = true;
            unsubscribe();
        };
    }, [matchId]);

    const send = useCallback(async (content: string) => {
        if (!user) return;
        const msg = await sendMessage.execute(matchId, user.id, content);
        setMessages((prev) => {
            if (prev.some((m) => m.id === msg.id)) return prev;
            return [...prev, msg];
        });
        return msg;
    }, [matchId, user]);

    return { messages, loading, send };
}
