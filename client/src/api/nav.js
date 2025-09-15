import { getJsonWithFallback } from './http';
import { translations } from '../translations';

export const fetchNav = (lang) =>
    getJsonWithFallback(
        `/nav/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            return { nav: t.nav };
        }
    );
