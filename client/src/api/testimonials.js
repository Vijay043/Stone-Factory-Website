import { getJsonWithFallback } from './http';
import { translations } from '../translations';

export const fetchTestimonials = (lang) =>
    getJsonWithFallback(
        `/testimonials/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            return t.testimonials;
        }
    );
