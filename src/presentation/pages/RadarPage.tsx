import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radar as RadarIcon, SlidersHorizontal, RefreshCw, MapPin, AlertCircle } from 'lucide-react';
import { useRadar } from '../hooks/useRadar';
import { useMatches } from '../hooks/useMatches';
import { RadarCard } from '../components/RadarCard';
import { Skeleton } from '../components/Skeleton';
import type { RadarMode, RadarGoal } from '../../domain/value-objects';

const MODES: { value: RadarMode; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'amateur', label: 'Amateur' },
    { value: 'pro', label: 'Pro' },
];

const GOALS: { value: RadarGoal; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'social', label: 'Social' },
    { value: 'training', label: 'Training' },
    { value: 'competition', label: 'Competition' },
];

const RADII = [
    { value: 5_000, label: '<5km' },
    { value: 15_000, label: '<15km' },
    { value: 30_000, label: '<30km' },
    { value: 50_000, label: '<50km' },
];

export default function RadarPage() {
    const { candidates, filters, setFilters, city, loading, error, refresh } = useRadar();
    const { requestMatch } = useMatches();
    const [showFilters, setShowFilters] = useState(false);
    const [matchingId, setMatchingId] = useState<string | null>(null);
    const [matchSuccess, setMatchSuccess] = useState('');

    const handleMatch = async (candidateId: string) => {
        setMatchingId(candidateId);
        try {
            await requestMatch(candidateId);
            setMatchSuccess('Match request sent! 🎉');
            setTimeout(() => setMatchSuccess(''), 3000);
        } catch {
            // Could already be matched
        } finally {
            setMatchingId(null);
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <header className="px-4 pt-4 pb-2 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text)] flex items-center gap-2">
                        <RadarIcon size={20} className="text-[var(--color-primary)]" />
                        Radar
                    </h1>
                    {city && (
                        <p className="text-xs text-[var(--color-text-secondary)] flex items-center gap-1 mt-0.5">
                            <MapPin size={10} /> {city}
                        </p>
                    )}
                </div>
                <div className="flex gap-2">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowFilters(!showFilters)}
                        className={`p-2.5 rounded-xl border transition-colors ${showFilters
                                ? 'bg-[var(--color-primary)]/20 border-[var(--color-primary)] text-[var(--color-primary)]'
                                : 'bg-[var(--color-surface-elevated)] border-[var(--color-border)] text-[var(--color-text-muted)]'
                            }`}
                    >
                        <SlidersHorizontal size={18} />
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={refresh}
                        className="p-2.5 rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                    >
                        <RefreshCw size={18} />
                    </motion.button>
                </div>
            </header>

            {/* Filters panel */}
            <AnimatePresence>
                {showFilters && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden px-4"
                    >
                        <div className="bg-[var(--color-surface-elevated)] rounded-xl p-4 mb-2 space-y-3 border border-[var(--color-border)]">
                            {/* Mode filter */}
                            <div>
                                <label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 block">Mode</label>
                                <div className="flex gap-2">
                                    {MODES.map((m) => (
                                        <button
                                            key={m.value}
                                            onClick={() => setFilters({ ...filters, mode: m.value })}
                                            className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${filters.mode === m.value
                                                    ? 'bg-[var(--color-primary)] text-white'
                                                    : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'
                                                }`}
                                        >
                                            {m.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Goal filter */}
                            <div>
                                <label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 block">Goal</label>
                                <div className="flex gap-2">
                                    {GOALS.map((g) => (
                                        <button
                                            key={g.value}
                                            onClick={() => setFilters({ ...filters, goal: g.value })}
                                            className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${filters.goal === g.value
                                                    ? 'bg-[var(--color-primary)] text-white'
                                                    : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'
                                                }`}
                                        >
                                            {g.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Radius filter */}
                            <div>
                                <label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 block">Radius</label>
                                <div className="flex gap-2">
                                    {RADII.map((r) => (
                                        <button
                                            key={r.value}
                                            onClick={() => setFilters({ ...filters, radiusMeters: r.value })}
                                            className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${filters.radiusMeters === r.value
                                                    ? 'bg-[var(--color-primary)] text-white'
                                                    : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'
                                                }`}
                                        >
                                            {r.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Match success toast */}
            <AnimatePresence>
                {matchSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mx-4 mb-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl px-4 py-2.5 text-emerald-400 text-sm text-center"
                    >
                        {matchSuccess}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 pb-4">
                {loading ? (
                    <div className="space-y-3 mt-2">
                        <Skeleton className="h-20 w-full" count={4} />
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                        <AlertCircle size={40} className="text-[var(--color-danger)] opacity-60" />
                        <p className="text-[var(--color-text-secondary)] text-sm">{error}</p>
                        <button
                            onClick={refresh}
                            className="text-xs text-[var(--color-primary)] underline"
                        >
                            Try again
                        </button>
                    </div>
                ) : candidates.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                        <motion.div
                            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <RadarIcon size={48} className="text-[var(--color-primary)]" />
                        </motion.div>
                        <p className="text-[var(--color-text-secondary)] text-sm">No nearby athletes found</p>
                        <p className="text-[var(--color-text-muted)] text-xs">Try adjusting your filters or radius</p>
                    </div>
                ) : (
                    <div className="space-y-3 mt-2">
                        <p className="text-xs text-[var(--color-text-muted)]">
                            {candidates.length} athlete{candidates.length !== 1 ? 's' : ''} nearby
                        </p>
                        <AnimatePresence>
                            {candidates.map((c) => (
                                <RadarCard
                                    key={c.id}
                                    candidate={c}
                                    onMatch={handleMatch}
                                    loading={matchingId === c.id}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
}
