import { getJsonWithFallback } from './http';
import { translations } from '../translations';

// Local fallback bundler for ui (hero/about/prompts + top-level ui/quote/langToggle/contactNav)
function localUI(lang) {
    const t = translations[lang] || translations.en;
    return {
        ui: {
            quote: t.quote,
            contactNav: t.contactNav,
            langToggle: t.langToggle
        },
        hero: {
            title: t.heroTitle,
            copy: t.heroCopy
        },
        about: {
            title: t.aboutTitle,
            subtitle: t.aboutSubtitle,
            copy: t.aboutCopy,
            expanded: t.aboutExpanded,
            why: t.aboutWhy,
            list: t.aboutList
        },
        prompts: {
            contactLink: t.contactLinkPrompt,
            about: t.aboutPrompt,
            process: t.processPrompt,
            products: t.productsPrompt
        }
    };
}

/**
 * Fetches hero/about/prompts/ui strings from backend route `/ui/:lang`.
 * If backend fails repeatedly, returns values from translations.js
 */
export const fetchUI = (lang) => getJsonWithFallback(
    `/ui/${lang}`,
    () => localUI(lang)
);
