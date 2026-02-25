export type MatchStatus = 'pending' | 'accepted' | 'declined' | 'expired';

export interface Match {
    id: string;
    requesterId: string;
    receiverId: string;
    status: MatchStatus;
    createdAt: string;
    acceptedAt: string | null;
}
