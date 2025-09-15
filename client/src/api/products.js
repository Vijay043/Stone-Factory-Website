import { getJsonWithFallback } from './http';
import { translations } from '../translations';

export const fetchProductsSection = (lang) =>
    getJsonWithFallback(
        `/products/section/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            return {
                productsTitle: t.productsTitle,
                productsCopy: t.productsCopy,
                viewAll: t.viewAll,
                productFilters: t.productFilters
            };
        }
    );

export const fetchProducts = (lang) =>
    getJsonWithFallback(
        `/products/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            return t.products; // already in desired shape
        }
    );
