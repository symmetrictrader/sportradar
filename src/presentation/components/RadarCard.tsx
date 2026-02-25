import { motion } from 'framer-motion';
import { MapPin, Star, Play } from 'lucide-react';
import type { RadarCandidate } from '../../domain/ports';

interface RadarCardProps {
    candidate: RadarCandidate;
    onMatch: (id: string) => void;
    loading?: boolean;
}

export function RadarCard({ candidate, onMatch, loading }: RadarCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-2xl p-4 flex gap-4 items-center"
        >
            {/* Avatar */}
            <div className="w-14 h-14 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center shrink-0 overflow-hidden">
                {candidate.avatarUrl ? (
                    <img src={candidate.avatarUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                    <span className="text-xl font-bold text-[var(--color-primary)]">
                        {candidate.displayName.charAt(0).toUpperCase()}
                    </span>
                )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-[var(--color-text)] font-semibold truncate">{candidate.displayName}</h3>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${candidate.mode === 'pro'
                            ? 'bg-indigo-500/20 text-indigo-400'
                            : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                        {candidate.mode.toUpperCase()}
                    </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-[var(--color-text-secondary)]">
                    <span className="flex items-center gap-1">
                        <MapPin size={12} /> {candidate.distanceBucket}
                    </span>
                    {candidate.ratingCount > 0 && (
                        <span className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400" /> {candidate.ratingAvg.toFixed(1)}
                        </span>
                    )}
                    {candidate.baseCity && (
                        <span className="truncate">{candidate.baseCity}</span>
                    )}
                </div>

                {/* Sports pills */}
                {candidate.sports.length > 0 && (
                    <div className="flex gap-1.5 mt-2 overflow-x-auto">
                        {candidate.sports.slice(0, 3).map((s) => (
                            <span
                                key={s.id}
                                className="text-[10px] px-2 py-0.5 bg-[var(--color-surface-elevated)] rounded-full text-[var(--color-text-secondary)] whitespace-nowrap"
                            >
                                {s.icon} {s.name}
                            </span>
                        ))}
                        {candidate.sports.length > 3 && (
                            <span className="text-[10px] text-[var(--color-text-muted)]">+{candidate.sports.length - 3}</span>
                        )}
                    </div>
                )}
            </div>

            {/* Match button */}
            <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onMatch(candidate.id)}
                disabled={loading}
                className="w-11 h-11 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shrink-0 shadow-lg disabled:opacity-50"
            >
                <Play size={18} />
            </motion.button>
        </motion.div>
    );
}
