import { getJsonWithFallback, postJson } from './http';
import { translations } from '../translations';

export const fetchContact = (lang) =>
    getJsonWithFallback(
        `/contact/${lang}`,
        () => {
            const t = translations[lang] || translations.en;
            // adapt to backend shape { contact: { heading, sub, address, formHeading, phone:[], email:[], form:{} } }
            return {
                contact: {
                    heading: t.contact.heading,
                    sub: t.contact.sub,
                    address: t.contact.address,
                    formHeading: t.contact.formHeading,
                    phone: t.contact.phone,
                    email: t.contact.email,
                    form: t.contact.form
                }
            };
        }
    );

export const submitContact = (payload) => postJson('/contact', payload);
