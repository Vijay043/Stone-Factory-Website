import React from 'react';

export default function Process({ title, copy, steps = [] }) {
    return (
        <section id="process" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center">{title}</h2>
                <p className="text-center text-gray-600 mb-8">{copy}</p>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {steps.map((s, i) => (
                        <div key={i} className="bg-white p-6 rounded shadow hover:shadow-lg">
                            <i className={`${s.icon} text-4xl text-red-500`} />
                            <h3 className="mt-2 font-semibold">{s.title}</h3>
                            <p className="text-gray-600">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
