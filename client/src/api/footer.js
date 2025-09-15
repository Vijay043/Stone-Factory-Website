import { getJsonWithFallback } from './http';
import { translations } from '../translations';

export const fetchFooter = (lang) =>
    getJsonWithFallback(
        `/footer/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            return {
                footer: {
                    about: t.footer.about,
                    products: t.footer.products,
                    contact: t.footer.contact,
                    social: t.footer.social,
                    copyright: t.footer.copyright
                }
            };
        }
    );
