import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Flag, X } from 'lucide-react';
import type { Match } from '../../domain/entities/Match';
import { useTrust } from '../hooks/useTrust';

export function TrustModals({
    ratingMatch,
    reportingMatch,
    onClose,
    currentUserId,
}: {
    ratingMatch: Match | null;
    reportingMatch: Match | null;
    onClose: () => void;
    currentUserId: string;
}) {
    const { rateMatch, report } = useTrust();

    // Rating State
    const [score, setScore] = useState(5);
    const [feedback, setFeedback] = useState('');

    // Report State
    const [reason, setReason] = useState('inappropriate_behavior');
    const [details, setDetails] = useState('');

    const isVisible = !!ratingMatch || !!reportingMatch;

    const handleRate = async () => {
        if (!ratingMatch) return;
        const ratedId = ratingMatch.requesterId === currentUserId ? ratingMatch.receiverId : ratingMatch.requesterId;
        await rateMatch({ matchId: ratingMatch.id, ratedId, stars: score, comment: feedback });
        onClose();
        setScore(5);
        setFeedback('');
    };

    const handleReport = async () => {
        if (!reportingMatch) return;
        const reportedId = reportingMatch.requesterId === currentUserId ? reportingMatch.receiverId : reportingMatch.requesterId;
        await report(reportedId, reason, details);
        onClose();
        setReason('inappropriate_behavior');
        setDetails('');
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl w-full max-w-sm overflow-hidden"
                    >
                        <div className="flex justify-between items-center p-4 border-b border-[var(--color-border)]">
                            <h2 className="text-lg font-bold text-[var(--color-text)] flex items-center gap-2">
                                {ratingMatch ? <><Star size={20} className="text-yellow-500" /> Rate Athlete</> : <><Flag size={20} className="text-red-500" /> Report Athlete</>}
                            </h2>
                            <button onClick={onClose} className="p-1 text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 space-y-4">
                            {ratingMatch && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Score (1-5)</label>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map(s => (
                                                <button
                                                    key={s}
                                                    onClick={() => setScore(s)}
                                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${score >= s ? 'bg-yellow-500 text-white' : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]'
                                                        }`}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Feedback (Optional)</label>
                                        <textarea
                                            value={feedback}
                                            onChange={e => setFeedback(e.target.value)}
                                            className="w-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-text)] text-sm"
                                            placeholder="Great match! Very punctual..."
                                            rows={3}
                                        />
                                    </div>
                                    <button
                                        onClick={handleRate}
                                        className="w-full bg-[var(--color-primary)] text-white font-bold py-3 rounded-xl"
                                    >
                                        Submit Rating
                                    </button>
                                </>
                            )}

                            {reportingMatch && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Reason</label>
                                        <select
                                            value={reason}
                                            onChange={e => setReason(e.target.value)}
                                            className="w-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-text)] text-sm"
                                        >
                                            <option value="inappropriate_behavior">Inappropriate Behavior</option>
                                            <option value="no_show">No Show</option>
                                            <option value="spam">Spam / Bot</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Details (Optional)</label>
                                        <textarea
                                            value={details}
                                            onChange={e => setDetails(e.target.value)}
                                            className="w-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-text)] text-sm"
                                            placeholder="Please provide any additional context..."
                                            rows={3}
                                        />
                                    </div>
                                    <button
                                        onClick={handleReport}
                                        className="w-full bg-red-500 text-white font-bold py-3 rounded-xl"
                                    >
                                        Submit Report
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
