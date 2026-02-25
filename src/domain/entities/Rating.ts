export interface Rating {
    id: string;
    matchId: string;
    raterId: string;
    ratedId: string;
    stars: number;
    comment: string;
    isVisible: boolean;
    createdAt: string;
}
