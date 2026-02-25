import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type ThemeMode = 'amateur' | 'pro';

interface ThemeContextValue {
    mode: ThemeMode;
    setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
    mode: 'amateur',
    setMode: () => { },
});

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>(() => {
        return (localStorage.getItem('sr_theme') as ThemeMode) || 'amateur';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', mode);
        localStorage.setItem('sr_theme', mode);
    }, [mode]);

    return (
        <ThemeContext.Provider value={{ mode, setMode }}>
            {children}
        </ThemeContext.Provider>
    );
}
