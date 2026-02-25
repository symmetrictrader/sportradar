import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AuthUser, AuthSession } from '../../domain/entities/Auth';

interface AuthContextValue {
    user: AuthUser | null;
    session: AuthSession | null;
    loading: boolean;
    setAuth: (user: AuthUser | null, session: AuthSession | null) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue>({
    user: null,
    session: null,
    loading: true,
    setAuth: () => { },
    logout: () => { },
});

// eslint-disable-next-line react-refresh/only-export-components
export const useAuthContext = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [session, setSession] = useState<AuthSession | null>(null);
    const [loading, setLoading] = useState(true);

    const setAuth = (u: AuthUser | null, s: AuthSession | null) => {
        setUser(u);
        setSession(s);
        setLoading(false);
    };

    const logout = () => {
        setUser(null);
        setSession(null);
    };

    return (
        <AuthContext.Provider value={{ user, session, loading, setAuth, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
