import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Check, X, Star, Flag } from 'lucide-react';
import { useMatches } from '../hooks/useMatches';
import { useAuthContext } from '../state/AuthContext';
import { Skeleton } from '../components/Skeleton';
import { TrustModals } from '../components/TrustModals';
import type { Match } from '../../domain/entities/Match';

export default function ChatsPage() {
    const { user } = useAuthContext();
    const { matches, loading, acceptMatch, declineMatch } = useMatches();

    const [ratingMatch, setRatingMatch] = useState<Match | null>(null);
    const [reportingMatch, setReportingMatch] = useState<Match | null>(null);

    const accepted = matches.filter((m) => m.status === 'accepted');
    const pending = matches.filter((m) => m.status === 'pending' && m.receiverId === user?.id);
    const sent = matches.filter((m) => m.status === 'pending' && m.requesterId === user?.id);

    return (
        <div className="flex flex-col h-full">
            <header className="px-4 pt-4 pb-2">
                <h1 className="text-xl font-bold text-[var(--color-text)] flex items-center gap-2">
                    <MessageCircle size={20} className="text-[var(--color-primary)]" />
                    Chats
                </h1>
            </header>

            <div className="flex-1 overflow-y-auto px-4 pb-4">
                {loading ? (
                    <div className="space-y-3 mt-2"><Skeleton className="h-16 w-full" count={3} /></div>
                ) : matches.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full gap-3">
                        <MessageCircle size={48} className="text-[var(--color-primary)] opacity-40" />
                        <p className="text-[var(--color-text-secondary)] text-sm">No matches yet</p>
                        <p className="text-[var(--color-text-muted)] text-xs">Find athletes on the Radar tab</p>
                    </div>
                ) : (
                    <div className="space-y-4 mt-2">
                        {/* Pending invitations received */}
                        {pending.length > 0 && (
                            <div>
                                <h2 className="text-xs font-medium text-[var(--color-text-muted)] mb-2 uppercase tracking-wide">
                                    Pending ({pending.length})
                                </h2>
                                <AnimatePresence>
                                    {pending.map((m) => (
                                        <motion.div
                                            key={m.id}
                                            layout
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3 flex items-center gap-3 mb-2"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-sm font-bold text-[var(--color-primary)]">
                                                ?
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm text-[var(--color-text)] truncate">New match request</p>
                                                <p className="text-xs text-[var(--color-text-muted)]">{new Date(m.createdAt).toLocaleDateString()}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <motion.button
                                                    whileTap={{ scale: 0.85 }}
                                                    onClick={() => acceptMatch(m.id)}
                                                    className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center"
                                                >
                                                    <Check size={16} />
                                                </motion.button>
                                                <motion.button
                                                    whileTap={{ scale: 0.85 }}
                                                    onClick={() => declineMatch(m.id)}
                                                    className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center"
                                                >
                                                    <X size={16} />
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}

                        {/* Accepted matches (active chats) */}
                        {accepted.length > 0 && (
                            <div>
                                <h2 className="text-xs font-medium text-[var(--color-text-muted)] mb-2 uppercase tracking-wide">
                                    Active ({accepted.length})
                                </h2>
                                {accepted.map((m) => (
                                    <div
                                        key={m.id}
                                        className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3 flex items-center gap-3 mb-2 cursor-pointer"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-sm font-bold text-[var(--color-primary)]">
                                            ✓
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-[var(--color-text)]">Active match</p>
                                            <p className="text-xs text-[var(--color-text-muted)]">
                                                Matched {m.acceptedAt ? new Date(m.acceptedAt).toLocaleDateString() : ''}
                                            </p>
                                        </div>
                                        <div className="flex gap-2 ml-2">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setRatingMatch(m); }}
                                                className="p-2 text-yellow-500 bg-yellow-500/10 rounded-full hover:bg-yellow-500/20"
                                                title="Rate Athlete"
                                            >
                                                <Star size={16} />
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setReportingMatch(m); }}
                                                className="p-2 text-red-500 bg-red-500/10 rounded-full hover:bg-red-500/20"
                                                title="Report"
                                            >
                                                <Flag size={16} />
                                            </button>
                                            <div className="p-2 text-[var(--color-primary)] bg-[var(--color-primary)]/10 rounded-full">
                                                <MessageCircle size={16} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Sent requests */}
                        {sent.length > 0 && (
                            <div>
                                <h2 className="text-xs font-medium text-[var(--color-text-muted)] mb-2 uppercase tracking-wide">
                                    Sent ({sent.length})
                                </h2>
                                {sent.map((m) => (
                                    <div
                                        key={m.id}
                                        className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3 flex items-center gap-3 mb-2 opacity-60"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center text-sm text-[var(--color-text-muted)]">
                                            ⏳
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-[var(--color-text)]">Request sent</p>
                                            <p className="text-xs text-[var(--color-text-muted)]">{new Date(m.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            <TrustModals
                ratingMatch={ratingMatch}
                reportingMatch={reportingMatch}
                onClose={() => { setRatingMatch(null); setReportingMatch(null); }}
                currentUserId={user?.id || ''}
            />
        </div>
    );
}
