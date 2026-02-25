export interface AuthUser {
    id: string;
    email: string;
    createdAt: string;
}

export interface AuthSession {
    accessToken: string;
    refreshToken: string;
    expiresAt: number;
}
