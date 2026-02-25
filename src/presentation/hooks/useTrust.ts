import { useCallback } from 'react';
import { useAuthContext } from '../state/AuthContext';
import { blockUser, unblockUser, reportUser, createRating, getRatings } from '../../composition-root';

export function useTrust() {
    const { user } = useAuthContext();

    const block = useCallback(async (blockedId: string) => {
        if (!user) return;
        return blockUser.execute(user.id, blockedId);
    }, [user]);

    const unblock = useCallback(async (blockedId: string) => {
        if (!user) return;
        return unblockUser.execute(user.id, blockedId);
    }, [user]);

    const report = useCallback(async (reportedId: string, reason: string, context?: string) => {
        if (!user) return;
        return reportUser.execute({
            reporterId: user.id,
            reportedId,
            reason,
            context: context || '',
        });
    }, [user]);

    const rateMatch = useCallback(async (params: { matchId: string, ratedId: string, stars: number, comment?: string }) => {
        if (!user) return;
        return createRating.execute({
            raterId: user.id,
            matchId: params.matchId,
            ratedId: params.ratedId,
            stars: params.stars,
            comment: params.comment || '',
        });
    }, [user]);

    const fetchMatchRatings = useCallback(async (matchId: string) => {
        return getRatings.execute(matchId);
    }, []);

    return { block, unblock, report, rateMatch, fetchMatchRatings };
}
