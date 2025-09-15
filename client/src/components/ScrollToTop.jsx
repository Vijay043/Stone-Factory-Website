import React from 'react';

export default function ScrollToTop({ visible }) {
    if (!visible) return null;
    return (
        <button
            className="fixed bottom-20 right-6 bg-red-500 p-3 rounded-full shadow-lg text-white"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
            ↑
        </button>
    );
}
