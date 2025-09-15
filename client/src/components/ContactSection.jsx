import React, { useEffect, useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { fetchContact } from '../api/contact';
import ContactForm from './ContactForm';

export default function ContactSection({ lang = 'en', onSubmitted }) {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchContact(lang).then(setData);
    }, [lang]);

    if (!data) return null;
    const { contact } = data;

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 space-y-8">
                <h2 className="text-3xl font-bold">{contact.heading}</h2>
                <p className="text-gray-600">{contact.sub}</p>

                <div className="md:flex gap-8">
                    {/* LEFT PANEL */}
                    <div className="md:w-1/2 bg-gray-900 text-white p-8 rounded shadow space-y-6">
                        <div className="flex items-start">
                            <FaMapMarkerAlt className="text-red-500 mr-3 mt-1" />
                            <div className="whitespace-pre-line">{contact.address}</div>
                        </div>
                        <div className="flex items-start">
                            <FaPhoneAlt className="text-red-500 mr-3 mt-1" />
                            <div className="space-y-1">
                                {contact.phone.map((num, i) => (
                                    <a key={i} href={`tel:${num.replace(/\D/g, '')}`} className="block hover:underline">
                                        {num}
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-start">
                            <FaEnvelope className="text-red-500 mr-3 mt-1" />
                            <div className="space-y-1">
                                {contact.email.map((em, i) => (
                                    <a key={i} href={`mailto:${em}`} className="block hover:underline">
                                        {em}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* FORM */}
                    <ContactForm
                        formLabels={{
                            formHeading: contact.formHeading,
                            form: contact.form
                        }}
                        onSubmitted={onSubmitted}
                    />
                </div>

                {/* MAP */}
                <div className="h-80 relative rounded-lg overflow-hidden" id="map">
                    <iframe
                        title="Factory Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.2402927571086!2d75.82321471501517!3d26.794149083176113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDQ3JzM4LjgiTiA3NcKwNDknMjcuOSJF!5e0!3m2!1sen!2sin!4v1624455567897!5m2!1sen!2sin"
                        className="w-full h-full border-0 rounded-lg"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>

                    <div
                        className="absolute inset-0 z-10"
                        title="Open Directions"
                        onClick={() =>
                            window.open(
                                'https://www.google.com/maps/place/Shree+Mahadev+Stone+Industries/@24.7107451,76.001923,17z/data=!3m1!4b1!4m6!3m5!1s0x39656b006ce7fc49:0xe1072586ee76e150!8m2!3d24.7107402!4d76.0044979!16s%2Fg%2F11vzpyt3x3?entry=ttu&g_ep=EgoyMDI1MDczMC4wIKXMDSoASAFQAw%3D%3D',
                                '_blank'
                            )
                        }
                    />
                </div>
            </div>
        </section>
    );
}
