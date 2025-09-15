import React from 'react';

export default function Trust({ trustNumbers = [], trustLabels = [] }) {
    return (
        <section className="bg-gray-100 py-8">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center">
                {trustNumbers.map((n, i) => (
                    <div key={i} className="p-4">
                        <div className="text-4xl text-red-500 font-bold">{n}</div>
                        <div>{trustLabels[i]}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
