import React from 'react';

const GeometricBackground = () => {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-accent/20 rounded-full blur-3xl mix-blend-multiply filter opacity-50 animate-blob"></div>
            <div className="absolute top-0 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-highlight/20 rounded-full blur-3xl mix-blend-multiply filter opacity-50 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-1/3 w-72 h-72 md:w-96 md:h-96 bg-pink-300/20 rounded-full blur-3xl mix-blend-multiply filter opacity-50 animate-blob animation-delay-4000"></div>
        </div>
    );
};

export default GeometricBackground;
