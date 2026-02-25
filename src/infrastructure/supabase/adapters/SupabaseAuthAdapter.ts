import { supabase } from '../client';
import type { IAuthPort } from '../../../domain/ports';
import type { AuthUser, AuthSession } from '../../../domain/entities/Auth';

function mapUser(u: { id: string; email?: string; created_at?: string }): AuthUser {
    return { id: u.id, email: u.email ?? '', createdAt: u.created_at ?? '' };
}

function mapSession(s: { access_token: string; refresh_token: string; expires_at?: number }): AuthSession {
    return { accessToken: s.access_token, refreshToken: s.refresh_token, expiresAt: s.expires_at ?? 0 };
}

export class SupabaseAuthAdapter implements IAuthPort {
    async signUp(email: string, password: string, displayName: string) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { display_name: displayName } },
        });
        if (error || !data.user || !data.session) throw new Error(error?.message ?? 'Signup failed');
        return { user: mapUser(data.user), session: mapSession(data.session) };
    }

    async signIn(email: string, password: string) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error || !data.user || !data.session) throw new Error(error?.message ?? 'Login failed');
        return { user: mapUser(data.user), session: mapSession(data.session) };
    }

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw new Error(error.message);
    }

    async getSession() {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw new Error(error.message);
        if (!session) return null;
        return { user: mapUser(session.user), session: mapSession(session) };
    }

    onAuthChange(cb: (user: AuthUser | null, session: AuthSession | null) => void): () => void {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session) {
                cb(mapUser(session.user), mapSession(session));
            } else {
                cb(null, null);
            }
        });
        return () => subscription.unsubscribe();
    }
}
