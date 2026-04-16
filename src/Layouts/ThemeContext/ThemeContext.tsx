import React, { createContext, useState, ReactNode, useEffect } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    changeTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
    theme: 'light',
    changeTheme: () => {}
});

interface ThemeLayoutProps {
    children: ReactNode;
}

export function ThemeLayout({ children }: ThemeLayoutProps) {
    const [theme, setTheme] = useState<Theme>('light');

    const changeTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, changeTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}