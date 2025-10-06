
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
                Viral Thumbnail Creator
            </h1>
            <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">
                Instantly generate click-worthy thumbnails with the power of AI.
            </p>
        </header>
    );
};

export default Header;
