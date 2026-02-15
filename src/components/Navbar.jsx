import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';

const Navbar = () => {
    const [theme, setTheme] = useState('light');
    // We can observe the html class or local storage for theme, but for now default to light/toggle
    // The original HTML has data-theme="light"

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-3 md:py-4 bg-background/80 backdrop-blur-sm border-b border-foreground/10">
            <a className="flex items-center gap-2 z-50" href="/">
                <img alt="HYRUP" width="100" height="32" className="h-6 md:h-8 w-auto" src="/hyrup-logo.png" />
                <span className="headline-md hidden sm:inline">HYRUP</span>
            </a>

            <div className="flex items-center gap-3 md:gap-4">
                <nav className="hidden md:flex items-center gap-1">
                    <a href="https://fixforward.hyrup.in/" target="_blank" rel="noopener noreferrer" className="system-text-sm px-4 py-2 transition-colors btn btn-primary hover:opacity-90 rounded-[4px]">FIX FORWARD</a>
                    <a className="btn btn-ghost system-text-sm px-4 py-2 hover:bg-foreground/5 hover:text-accent transition-colors rounded-[4px]" href="/careers">CAREERS</a>
                </nav>

                <button
                    className="relative z-50 w-10 h-10 flex md:hidden flex-col items-center justify-center gap-1.5 hover:bg-foreground/5 transition-colors rounded-[4px]"
                    aria-label="Open menu"
                // Mobile menu logic would go here, simplified to match HTML structure which uses a button
                >
                    <span className="w-5 h-0.5 bg-foreground block"></span>
                    <span className="w-5 h-0.5 bg-foreground block"></span>
                    <span className="w-5 h-0.5 bg-foreground block"></span>
                </button>

                <a href="https://students.hyrup.in/" target="_blank" rel="noopener noreferrer" className="btn btn-primary system-text-sm px-4 md:px-6 py-2 z-50 rounded-[4px]">JOIN NOW</a>

                <div className="z-50">
                    <button onClick={toggleTheme} className="btn btn-ghost flex items-center gap-2 px-3 py-2 transition-all duration-200" aria-label="Switch to dark mode">
                        {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                        <span className="system-text-sm hidden sm:inline">DARK</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
