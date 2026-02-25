/**
 * Composition Root — wires infrastructure adapters to application use cases.
 * This is the ONLY place where infrastructure meets application.
 * Presentation layer imports from here, never from infrastructure directly.
 */

// ── Adapters ─────────────────────────────────────────────
import { SupabaseAuthAdapter } from './infrastructure/supabase/adapters/SupabaseAuthAdapter';
import { SupabaseStorageAdapter } from './infrastructure/supabase/adapters/SupabaseStorageAdapter';
import { NominatimAdapter } from './infrastructure/geocoding/adapters/NominatimAdapter';

// ── Repositories ─────────────────────────────────────────
import { SupabaseUserRepo } from './infrastructure/supabase/repositories/SupabaseUserRepo';
import { SupabaseRadarRepo } from './infrastructure/supabase/repositories/SupabaseRadarRepo';
import { SupabaseMatchRepo } from './infrastructure/supabase/repositories/SupabaseMatchRepo';
import { SupabaseMessageRepo } from './infrastructure/supabase/repositories/SupabaseMessageRepo';
import { SupabaseRatingRepo } from './infrastructure/supabase/repositories/SupabaseRatingRepo';
import { SupabaseSportRepo } from './infrastructure/supabase/repositories/SupabaseSportRepo';
import { SupabaseBlockRepo } from './infrastructure/supabase/repositories/SupabaseBlockRepo';
import { SupabaseReportRepo } from './infrastructure/supabase/repositories/SupabaseReportRepo';

// ── Use Cases ────────────────────────────────────────────
import { SignUpUseCase, SignInUseCase, SignOutUseCase, GetSessionUseCase } from './application/use-cases/auth';
import { SearchRadarUseCase, UpdateLocationUseCase } from './application/use-cases/radar';
import { GetMatchesUseCase, CreateMatchUseCase, UpdateMatchStatusUseCase } from './application/use-cases/match';
import { GetMessagesUseCase, SendMessageUseCase } from './application/use-cases/chat';
import { GetProfileUseCase, UpdateProfileUseCase, UpdateSportsUseCase, UploadAvatarUseCase, GetSportsUseCase } from './application/use-cases/profile';
import { GetRatingsUseCase, CreateRatingUseCase } from './application/use-cases/rating';
import { BlockUserUseCase, UnblockUserUseCase, ReportUserUseCase } from './application/use-cases/trust';

// ── Instantiate adapters (singletons) ────────────────────
const authAdapter = new SupabaseAuthAdapter();
const storageAdapter = new SupabaseStorageAdapter();
const geocoding = new NominatimAdapter();

const userRepo = new SupabaseUserRepo();
const radarRepo = new SupabaseRadarRepo();
const matchRepo = new SupabaseMatchRepo();
const messageRepo = new SupabaseMessageRepo();
const ratingRepo = new SupabaseRatingRepo();
const sportRepo = new SupabaseSportRepo();
const blockRepo = new SupabaseBlockRepo();
const reportRepo = new SupabaseReportRepo();

// ── Export wired use cases ───────────────────────────────
export const signUp = new SignUpUseCase(authAdapter);
export const signIn = new SignInUseCase(authAdapter);
export const signOut = new SignOutUseCase(authAdapter);
export const getSession = new GetSessionUseCase(authAdapter);

export const searchRadar = new SearchRadarUseCase(radarRepo);
export const updateLocation = new UpdateLocationUseCase(radarRepo);

export const getMatches = new GetMatchesUseCase(matchRepo);
export const createMatch = new CreateMatchUseCase(matchRepo);
export const updateMatchStatus = new UpdateMatchStatusUseCase(matchRepo);

export const getMessages = new GetMessagesUseCase(messageRepo);
export const sendMessage = new SendMessageUseCase(messageRepo);

export const getProfile = new GetProfileUseCase(userRepo);
export const updateProfile = new UpdateProfileUseCase(userRepo);
export const updateSports = new UpdateSportsUseCase(userRepo);
export const uploadAvatar = new UploadAvatarUseCase(storageAdapter, userRepo);
export const getSports = new GetSportsUseCase(sportRepo);

export const getRatings = new GetRatingsUseCase(ratingRepo);
export const createRating = new CreateRatingUseCase(ratingRepo);

export const blockUser = new BlockUserUseCase(blockRepo);
export const unblockUser = new UnblockUserUseCase(blockRepo);
export const reportUser = new ReportUserUseCase(reportRepo);

// ── Export raw adapters for hooks that need them ──────────
export { authAdapter, messageRepo, geocoding };
