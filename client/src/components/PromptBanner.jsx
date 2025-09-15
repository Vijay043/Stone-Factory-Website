import React from 'react';

export default function PromptBanner({ prompt }) {
    if (!prompt) return null;
    return (
        <div className="fixed top-16 inset-x-0 bg-yellow-100 text-yellow-900 p-4 text-center z-40">
            {prompt}
        </div>
    );
}
