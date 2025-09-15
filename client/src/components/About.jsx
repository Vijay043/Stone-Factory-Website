import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

export default function About({ title, subtitle, copy, expanded, why, list = [] }) {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 space-y-6">
                <h2 className="text-3xl font-bold text-center">{title}</h2>
                <p className="text-center text-red-500">{subtitle}</p>
                <div className="md:flex gap-8 items-center">
                    <div className='md:w-1/2 flex md:justify-start justify-center'>
                        <img
                            src="/images/granitecobble.jpeg"
                            alt=""
                            className="rounded shadow w-3/4 md:w-full"
                        />
                    </div>
                    <div className="md:w-1/2 space-y-4 mt-6 md:mt-0">
                        <p>{copy}</p>
                        <p className="italic">{expanded}</p>
                        <h3 className="font-semibold">{why}</h3>
                        <ul className="space-y-2">
                            {list.map(item => (
                                <li key={item} className="flex items-start">
                                    <FaCheckCircle className="text-red-500 mr-2 mt-1" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
