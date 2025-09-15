import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import { fetchTestimonials } from '../api/testimonials';

export default function TestimonialsSection({ lang = 'en', title = '' }) {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetchTestimonials(lang).then(setItems);
    }, [lang]);

    return (
        <section className="py-20 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center">{title}</h2>
                <Swiper
                    modules={[Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000 }}
                    loop
                    className="mt-8"
                >
                    {items.map((ts, i) => (
                        <SwiperSlide key={i}>
                            <div className="bg-white p-6 rounded shadow text-center space-y-4 max-w-md mx-auto">
                                <img
                                    src={ts.img}
                                    alt=""
                                    className="w-20 h-20 mx-auto rounded-full"
                                />
                                <h4 className="font-semibold">{ts.name}</h4>
                                <p className="text-red-500">{ts.role}</p>
                                <p className="italic text-gray-600">"{ts.quote}"</p>
                                <div className="text-yellow-400">
                                    {Array.from({ length: Math.floor(ts.stars) }).map((_, j) => (
                                        <i key={j} className="fas fa-star" />
                                    ))}
                                    {ts.stars % 1 !== 0 && <i className="fas fa-star-half-alt" />}
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
