import React from 'react';

const BackgroundShapes = () => {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
            <div className="absolute top-20 right-[15%] w-20 h-20 animate-spin-slow opacity-[0.15]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="15" y="15" width="70" height="70" transform="rotate(45 50 50)"></rect>
                    <rect x="25" y="25" width="50" height="50" transform="rotate(45 50 50)"></rect>
                </svg>
            </div>
            <div className="absolute top-[40%] left-[8%] w-28 h-28 animate-pulse-slow opacity-[0.12]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="50" cy="50" r="45"></circle>
                    <circle cx="50" cy="50" r="35"></circle>
                    <circle cx="50" cy="50" r="25"></circle>
                    <circle cx="50" cy="50" r="15"></circle>
                </svg>
            </div>
            <div className="absolute bottom-[30%] right-[10%] w-24 h-24 animate-spin-reverse opacity-[0.14]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="50" y1="5" x2="50" y2="95"></line>
                    <line x1="5" y1="50" x2="95" y2="50"></line>
                    <line x1="15" y1="15" x2="85" y2="85"></line>
                    <line x1="85" y1="15" x2="15" y2="85"></line>
                </svg>
            </div>
            <div className="absolute top-[60%] left-[20%] w-18 h-18 animate-float opacity-[0.12]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="10" y="10" width="80" height="80"></rect>
                    <rect x="20" y="20" width="60" height="60"></rect>
                    <rect x="30" y="30" width="40" height="40"></rect>
                    <rect x="40" y="40" width="20" height="20"></rect>
                </svg>
            </div>
            <div className="absolute top-[15%] left-[25%] w-20 h-20 animate-pulse-slow opacity-[0.12]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                    <line x1="50" y1="50" x2="90" y2="50"></line>
                    <line x1="50" y1="50" x2="86.955" y2="65.307"></line>
                    <line x1="50" y1="50" x2="78.284" y2="78.284"></line>
                    <line x1="50" y1="50" x2="65.307" y2="86.955"></line>
                    <line x1="50" y1="50" x2="50" y2="90"></line>
                    <line x1="50" y1="50" x2="34.693" y2="86.955"></line>
                    <line x1="50" y1="50" x2="21.716" y2="78.284"></line>
                    <line x1="50" y1="50" x2="13.045" y2="65.307"></line>
                    <line x1="50" y1="50" x2="10" y2="50.000"></line>
                    <line x1="50" y1="50" x2="13.045" y2="34.693"></line>
                    <line x1="50" y1="50" x2="21.716" y2="21.716"></line>
                    <line x1="50" y1="50" x2="34.693" y2="13.045"></line>
                    <line x1="50" y1="50" x2="50.000" y2="10"></line>
                    <line x1="50" y1="50" x2="65.307" y2="13.045"></line>
                    <line x1="50" y1="50" x2="78.284" y2="21.716"></line>
                    <line x1="50" y1="50" x2="86.955" y2="34.693"></line>
                    <circle cx="50" cy="50" r="4" fill="currentColor"></circle>
                </svg>
            </div>
            <div className="absolute bottom-[15%] left-[12%] w-16 h-16 animate-float-reverse opacity-[0.15]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 30 L10 10 L30 10"></path>
                    <path d="M70 10 L90 10 L90 30"></path>
                    <path d="M90 70 L90 90 L70 90"></path>
                    <path d="M30 90 L10 90 L10 70"></path>
                </svg>
            </div>
            <div className="absolute top-[25%] right-[25%] w-24 h-24 animate-spin-slow opacity-[0.1]">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="35" cy="35" r="20"></circle>
                    <circle cx="65" cy="35" r="20"></circle>
                    <circle cx="35" cy="65" r="20"></circle>
                    <circle cx="65" cy="65" r="20"></circle>
                </svg>
            </div>
            <div className="absolute top-[45%] right-[40%] w-3 h-3 rounded-full bg-foreground/20 animate-float"></div>
            <div className="absolute top-[70%] right-[60%] w-2.5 h-2.5 rounded-full bg-foreground/20 animate-float-reverse"></div>
            <div className="absolute top-[20%] left-[45%] w-2 h-2 rounded-full bg-foreground/15 animate-pulse-slow"></div>
            <div className="absolute bottom-[40%] right-[35%] w-2 h-2 rounded-full bg-foreground/15 animate-float"></div>
        </div>
    );
};

export default BackgroundShapes;
