import { useEffect, useCallback } from 'react';
import { useAuthContext } from '../state/AuthContext';
import { signUp as signUpUC, signIn as signInUC, signOut as signOutUC, authAdapter } from '../../composition-root';

export function useAuth() {
    const { user, session, loading, setAuth, logout } = useAuthContext();

    // Listen to Supabase auth state changes on mount
    useEffect(() => {
        const unsubscribe = authAdapter.onAuthChange((u, s) => {
            setAuth(u, s);
        });

        // Check for existing session
        authAdapter.getSession().then((result) => {
            if (result) {
                setAuth(result.user, result.session);
            } else {
                setAuth(null, null);
            }
        });

        return unsubscribe;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const signUp = useCallback(async (email: string, password: string, displayName: string) => {
        const result = await signUpUC.execute(email, password, displayName);
        setAuth(result.user, result.session);
        return result;
    }, [setAuth]);

    const signIn = useCallback(async (email: string, password: string) => {
        const result = await signInUC.execute(email, password);
        setAuth(result.user, result.session);
        return result;
    }, [setAuth]);

    const handleSignOut = useCallback(async () => {
        await signOutUC.execute();
        logout();
    }, [logout]);

    return { user, session, loading, signUp, signIn, signOut: handleSignOut };
}
