import React, { useEffect, useState } from 'react';
import { FaWhatsapp, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { fetchFooter } from '../api/footer';

export default function Footer({ lang = 'en' }) {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchFooter(lang).then(setData);
    }, [lang]);

    if (!data) return null;
    const { footer } = data;

    // ✅ Your custom social media links
    const socialLinks = [
        { icon: FaWhatsapp, url: 'https://wa.me/917426089711' },
        { icon: FaFacebookF, url: 'https://www.instagram.com/shree_mahadev_stone_industry/' },
        { icon: FaTwitter, url: 'https://x.com/VijayPatid52743' },
        { icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/vijay-patidar-2a4018260/' },
        { icon: FaInstagram, url: 'https://www.instagram.com/shree_mahadev_stone_industry/' },
    ];

    return (
        <footer className="bottom-0 w-full bg-gray-900 bg-opacity-95 backdrop-blur text-white z-50">
            <div className="max-w-7xl mx-auto p-4 flex flex-col md:flex-row items-center justify-between">
                <p className="text-center md:text-left">
                    {footer.about} <br />
                    {footer.copyright}
                </p>

                {/* ✅ Updated: Use your custom social links here */}
                <div className="flex space-x-4 mt-2 md:mt-0">
                    {socialLinks.map(({ icon: Icon, url }, idx) => (
                        <a
                            key={idx}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full bg-red-500 hover:bg-red-600"
                        >
                            <Icon className="text-white" />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
