import React from 'react';

export default function VideoSection() {
    return (
        <section className="mt-16 bg-white rounded-xl shadow-md overflow-hidden">
            <div className="relative aspect-video">
                <img
                    src="/images/factory2.jpg"
                    alt="Video thumbnail showing stone cutting process in our factory"
                    className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    {/* Optional overlay or play icon can go here */}
                </div>
            </div>
        </section>
    );
}
