import type { User, UserSport } from '../entities/User';
import type { Match, MatchStatus } from '../entities/Match';
import type { Message } from '../entities/Message';
import type { Rating } from '../entities/Rating';
import type { Sport } from '../entities/Sport';
import type { Block } from '../entities/Block';
import type { Report } from '../entities/Report';
import type { AuthUser, AuthSession } from '../entities/Auth';
import type { Location, RadarFilters, DistanceBucket } from '../value-objects';

/* ── Radar Result ────────────────────────────────────────── */
export interface RadarCandidate {
    id: string;
    displayName: string;
    bio: string;
    avatarUrl: string | null;
    mode: string;
    goal: string;
    ratingAvg: number;
    ratingCount: number;
    baseCity: string;
    distanceBucket: DistanceBucket;
    sports: { id: number; name: string; icon: string; level: number; isPrimary: boolean }[];
}

/* ── Auth Port ───────────────────────────────────────────── */
export interface IAuthPort {
    signUp(email: string, password: string, displayName: string): Promise<{ user: AuthUser; session: AuthSession }>;
    signIn(email: string, password: string): Promise<{ user: AuthUser; session: AuthSession }>;
    signOut(): Promise<void>;
    getSession(): Promise<{ user: AuthUser; session: AuthSession } | null>;
    onAuthChange(cb: (user: AuthUser | null, session: AuthSession | null) => void): () => void;
}

/* ── User / Profile Port ─────────────────────────────────── */
export interface IUserRepo {
    getById(id: string): Promise<User | null>;
    update(id: string, data: Partial<Pick<User, 'displayName' | 'bio' | 'avatarUrl' | 'mode' | 'goal' | 'availability' | 'baseCity' | 'isVisible' | 'ghostMode' | 'proStats'>>): Promise<User>;
    updateSports(userId: string, sports: Omit<UserSport, 'name' | 'icon'>[]): Promise<void>;
}

/* ── Radar Port ──────────────────────────────────────────── */
export interface IRadarPort {
    search(location: Location, filters: RadarFilters): Promise<RadarCandidate[]>;
    updateLocation(location: Location, city?: string): Promise<void>;
}

/* ── Match Port ──────────────────────────────────────────── */
export interface IMatchRepo {
    getByUser(userId: string): Promise<Match[]>;
    getById(id: string): Promise<Match | null>;
    create(requesterId: string, receiverId: string): Promise<Match>;
    updateStatus(matchId: string, status: MatchStatus): Promise<Match>;
}

/* ── Message Port ────────────────────────────────────────── */
export interface IMessageRepo {
    getByMatch(matchId: string): Promise<Message[]>;
    send(matchId: string, senderId: string, content: string): Promise<Message>;
    onNewMessage(matchId: string, cb: (msg: Message) => void): () => void;
}

/* ── Rating Port ─────────────────────────────────────────── */
export interface IRatingRepo {
    getByMatch(matchId: string): Promise<Rating[]>;
    create(data: Omit<Rating, 'id' | 'isVisible' | 'createdAt'>): Promise<Rating>;
}

/* ── Sport Port ──────────────────────────────────────────── */
export interface ISportRepo {
    getAll(): Promise<Sport[]>;
}

/* ── Block Port ──────────────────────────────────────────── */
export interface IBlockRepo {
    getByUser(userId: string): Promise<Block[]>;
    block(blockerId: string, blockedId: string): Promise<Block>;
    unblock(blockerId: string, blockedId: string): Promise<void>;
}

/* ── Report Port ─────────────────────────────────────────── */
export interface IReportRepo {
    create(data: Omit<Report, 'id' | 'createdAt'>): Promise<Report>;
}

/* ── Storage Port ────────────────────────────────────────── */
export interface IStoragePort {
    uploadAvatar(userId: string, file: File): Promise<string>;
    deleteAvatar(userId: string, path: string): Promise<void>;
}

/* ── Geocoding Port ──────────────────────────────────────── */
export interface IGeocodingPort {
    reverseGeocode(location: Location): Promise<string>;
}
