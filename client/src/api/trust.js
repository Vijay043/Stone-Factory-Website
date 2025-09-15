import { getJsonWithFallback } from './http';
import { translations } from '../translations';

export const fetchTrust = (lang) =>
    getJsonWithFallback(
        `/trust/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            return { trustNumbers: t.trustNumbers, trustLabels: t.trustLabels };
        }
    );
