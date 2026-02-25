import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCircle, LogOut, Camera, Save, Star, Shield, Eye, EyeOff } from 'lucide-react';
import { useProfile } from '../hooks/useProfile';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../theme/ThemeProvider';
import { Skeleton } from '../components/Skeleton';

export default function ProfilePage() {
    const { profile, loading, update, setAvatar } = useProfile();
    const { signOut } = useAuth();
    const { mode, setMode } = useTheme();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ displayName: '', bio: '', goal: '' as string });
    const [saving, setSaving] = useState(false);

    const startEdit = () => {
        if (profile) {
            setForm({ displayName: profile.displayName, bio: profile.bio, goal: profile.goal });
            setEditing(true);
        }
    };

    const saveProfile = async () => {
        if (!profile) return;
        setSaving(true);
        try {
            await update({
                displayName: form.displayName,
                bio: form.bio,
                goal: form.goal as 'social' | 'training' | 'competition',
            });
            setEditing(false);
        } finally {
            setSaving(false);
        }
    };

    const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) await setAvatar(file);
    };

    const toggleVisibility = async () => {
        if (!profile) return;
        await update({ isVisible: !profile.isVisible });
    };

    const toggleGhostMode = async () => {
        if (!profile) return;
        await update({ ghostMode: !profile.ghostMode });
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
                <Skeleton className="w-20 h-20 rounded-full" />
                <Skeleton className="w-40 h-5" />
                <Skeleton className="w-60 h-4" />
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-y-auto">
            <header className="px-4 pt-4 pb-2 flex items-center justify-between">
                <h1 className="text-xl font-bold text-[var(--color-text)] flex items-center gap-2">
                    <UserCircle size={20} className="text-[var(--color-primary)]" />
                    Profile
                </h1>
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={signOut}
                    className="p-2.5 rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] text-red-400"
                >
                    <LogOut size={18} />
                </motion.button>
            </header>

            <div className="px-4 pb-4 space-y-4">
                {/* Avatar + Name */}
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-[var(--color-primary)]/20 overflow-hidden flex items-center justify-center">
                            {profile?.avatarUrl ? (
                                <img src={profile.avatarUrl} alt="" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-3xl font-bold text-[var(--color-primary)]">
                                    {profile?.displayName.charAt(0).toUpperCase() ?? '?'}
                                </span>
                            )}
                        </div>
                        <label className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[var(--color-primary)] flex items-center justify-center cursor-pointer">
                            <Camera size={14} className="text-white" />
                            <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                        </label>
                    </div>
                    <div className="flex-1">
                        {editing ? (
                            <input
                                value={form.displayName}
                                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                                className="bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-[var(--color-text)] w-full text-lg font-semibold"
                            />
                        ) : (
                            <h2 className="text-lg font-semibold text-[var(--color-text)]">{profile?.displayName || 'Set your name'}</h2>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${profile?.mode === 'pro' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/20 text-emerald-400'
                                }`}>
                                {(profile?.mode ?? 'amateur').toUpperCase()}
                            </span>
                            {(profile?.ratingCount ?? 0) > 0 && (
                                <span className="text-xs text-[var(--color-text-secondary)] flex items-center gap-1">
                                    <Star size={12} className="text-amber-400" /> {profile?.ratingAvg.toFixed(1)}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Bio */}
                <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3">
                    <label className="text-xs font-medium text-[var(--color-text-muted)] mb-1 block">Bio</label>
                    {editing ? (
                        <textarea
                            value={form.bio}
                            onChange={(e) => setForm({ ...form, bio: e.target.value })}
                            rows={3}
                            className="w-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text)] resize-none"
                        />
                    ) : (
                        <p className="text-sm text-[var(--color-text-secondary)]">{profile?.bio || 'Tell others about yourself...'}</p>
                    )}
                </div>

                {/* Theme toggle */}
                <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3">
                    <label className="text-xs font-medium text-[var(--color-text-muted)] mb-2 block">Theme</label>
                    <div className="flex gap-2">
                        {(['amateur', 'pro'] as const).map((m) => (
                            <button
                                key={m}
                                onClick={() => setMode(m)}
                                className={`flex-1 text-sm py-2 rounded-lg transition-colors ${mode === m
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'
                                    }`}
                            >
                                {m === 'amateur' ? '🏃 Amateur' : '💪 Pro'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sports */}
                <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3">
                    <label className="text-xs font-medium text-[var(--color-text-muted)] mb-2 block">My Sports</label>
                    {profile?.sports.length ? (
                        <div className="flex flex-wrap gap-2">
                            {profile.sports.map((s) => (
                                <span key={s.sportId} className="text-xs px-3 py-1.5 bg-[var(--color-surface-elevated)] rounded-full text-[var(--color-text-secondary)]">
                                    {s.icon} {s.name} (Lv.{s.level})
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-[var(--color-text-muted)]">No sports selected yet</p>
                    )}
                </div>

                {/* Privacy */}
                <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3 space-y-3">
                    <label className="text-xs font-medium text-[var(--color-text-muted)] block">Privacy</label>
                    <button onClick={toggleVisibility} className="flex items-center justify-between w-full">
                        <span className="text-sm text-[var(--color-text)] flex items-center gap-2">
                            {profile?.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
                            Visible on Radar
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${profile?.isVisible ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                            {profile?.isVisible ? 'ON' : 'OFF'}
                        </span>
                    </button>
                    <button onClick={toggleGhostMode} className="flex items-center justify-between w-full">
                        <span className="text-sm text-[var(--color-text)] flex items-center gap-2">
                            <Shield size={16} /> Ghost Mode
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${profile?.ghostMode ? 'bg-amber-500/20 text-amber-400' : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]'
                            }`}>
                            {profile?.ghostMode ? 'ON' : 'OFF'}
                        </span>
                    </button>
                </div>

                {/* Edit/Save button */}
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={editing ? saveProfile : startEdit}
                    disabled={saving}
                    className="w-full bg-[var(--color-primary)] text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {editing ? <><Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}</> : 'Edit Profile'}
                </motion.button>
            </div>
        </div>
    );
}
