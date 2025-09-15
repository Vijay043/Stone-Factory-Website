import { getJsonWithFallback } from './http';
import { translations } from '../translations';

export const fetchProcess = (lang) =>
    getJsonWithFallback(
        `/process/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            return {
                processTitle: t.processTitle,
                processCopy: t.processCopy,
                processSteps: t.processSteps
            };
        }
    );
