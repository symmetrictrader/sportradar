import { NavLink } from 'react-router-dom';
import { Radar, MessageCircle, UserCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const tabs = [
    { to: '/radar', icon: Radar, label: 'Radar' },
    { to: '/chats', icon: MessageCircle, label: 'Chats' },
    { to: '/profile', icon: UserCircle, label: 'Profile' },
] as const;

export function BottomTabBar() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-surface-elevated)] border-t border-[var(--color-border)] pb-safe select-none">
            <div className="flex justify-around items-center h-16 max-w-md mx-auto">
                {tabs.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className="flex-1"
                    >
                        {({ isActive }) => (
                            <motion.div
                                whileTap={{ scale: 0.9 }}
                                className="flex flex-col items-center gap-0.5 py-2"
                            >
                                <Icon
                                    size={22}
                                    className={`transition-colors ${isActive
                                        ? 'text-[var(--color-primary)]'
                                        : 'text-[var(--color-text-muted)]'
                                        }`}
                                />
                                <span
                                    className={`text-[10px] font-medium transition-colors ${isActive
                                        ? 'text-[var(--color-primary)]'
                                        : 'text-[var(--color-text-muted)]'
                                        }`}
                                >
                                    {label}
                                </span>
                            </motion.div>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}
