import React from 'react';

export default function Header({ nav, tUIPrompts, quoteText, langToggle, onLangToggle, onNavClick, mobileOpen, setMobileOpen }) {
    return (
        <header className="fixed top-0 w-full bg-gray-900 bg-opacity-95 backdrop-blur z-50">
            <nav className="max-w-7xl mx-auto px-4 flex h-16 items-center justify-between text-white">
                <div className="font-bold">Shree Mahadev <span className="text-red-500">Stone Industry</span></div>
                <div className="hidden md:flex space-x-4">
                    {nav.map((lbl, i) => {
                        const id = lbl.toLowerCase();
                        const promptMap = {
                            contact: tUIPrompts.contactLink,
                            about: tUIPrompts.about,
                            process: tUIPrompts.process,
                            products: tUIPrompts.products,
                            home: '',
                        };
                        return (
                            <button
                                key={i}
                                className="text-white hover:underline px-3"
                                onClick={() => onNavClick(id, promptMap[id])}
                            >
                                {lbl}
                            </button>
                        );
                    })}
                    <button
                        className="bg-red-500 px-4 py-1 rounded"
                        onClick={() => onNavClick('contact', tUIPrompts.contactLink)}
                    >
                        {quoteText}
                    </button>

                    <button
                        className="border border-white px-3 rounded"
                        onClick={onLangToggle}
                    >
                        {langToggle}
                    </button>
                </div>
                <button
                    className="md:hidden text-white text-2xl"
                    onClick={() => setMobileOpen(o => !o)}
                >
                    ☰
                </button>
            </nav>

            {mobileOpen && (
                <div className="bg-gray-800 text-white p-4 space-y-2">
                    {nav.map((lbl, i) => {
                        const id = lbl.toLowerCase();
                        const promptMap = {
                            contact: tUIPrompts.contactLink,
                            about: tUIPrompts.about,
                            process: tUIPrompts.process,
                            products: tUIPrompts.products,
                            home: '',
                        };
                        return (
                            <button
                                key={i}
                                className="text-white hover:underline px-3"
                                onClick={() => onNavClick(id, promptMap[id])}
                            >
                                {lbl}
                            </button>
                        );
                    })}
                    <button
                        className="bg-red-500 px-4 py-1 rounded"
                        onClick={() => onNavClick('contact', tUIPrompts.contactLink)}
                    >
                        {quoteText}
                    </button>

                    <button
                        className="border border-white px-3 rounded"
                        onClick={onLangToggle}
                    >
                        {langToggle}
                    </button>
                </div>
            )}
        </header>
    );
}
