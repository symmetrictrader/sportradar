import { useState, useEffect, useCallback } from 'react';
import type { User } from '../../domain/entities/User';
import type { Sport } from '../../domain/entities/Sport';
import { getProfile, updateProfile, getSports, uploadAvatar, updateSports } from '../../composition-root';
import { useAuthContext } from '../state/AuthContext';

export function useProfile() {
    const { user: authUser } = useAuthContext();
    const [profile, setProfile] = useState<User | null>(null);
    const [sports, setSports] = useState<Sport[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authUser) return;

        let cancelled = false;

        Promise.all([
            getProfile.execute(authUser.id),
            getSports.execute(),
        ]).then(([p, s]) => {
            if (!cancelled) {
                setProfile(p);
                setSports(s);
                setLoading(false);
            }
        }).catch(() => {
            if (!cancelled) setLoading(false);
        });

        return () => { cancelled = true; };
    }, [authUser]);

    const update = useCallback(async (data: Parameters<typeof updateProfile.execute>[1]) => {
        if (!authUser) return;
        const updated = await updateProfile.execute(authUser.id, data);
        setProfile(updated);
        return updated;
    }, [authUser]);

    const setUserSports = useCallback(async (items: { sportId: number; isPrimary: boolean; level: number }[]) => {
        if (!authUser) return;
        await updateSports.execute(authUser.id, items);
        // Refresh profile to get updated sport names
        const p = await getProfile.execute(authUser.id);
        setProfile(p);
    }, [authUser]);

    const setAvatar = useCallback(async (file: File) => {
        if (!authUser) return;
        const url = await uploadAvatar.execute(authUser.id, file);
        setProfile((prev) => prev ? { ...prev, avatarUrl: url } : prev);
        return url;
    }, [authUser]);

    return { profile, sports, loading, update, setUserSports, setAvatar };
}
