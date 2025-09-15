import React from 'react';

export default function Hero({ title, copy }) {
    return (
        <section id="home" className="h-screen relative bg-black text-white flex items-center justify-center">
            <img
                src="/images/factory1.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-60" />
            <div className="relative text-center space-y-4 p-4">
                <h1 className="text-4xl md:text-6xl">{title}</h1>
                <p className="max-w-2xl mx-auto">{copy}</p>
            </div>
        </section>
    );
}
