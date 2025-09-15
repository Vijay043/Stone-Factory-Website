import { pool } from '../db/pool.js';
import { asyncHandler } from '../utils/http.js';

async function getLangId(lang) {
    const [rows] = await pool.execute('SELECT id FROM languages WHERE code=? LIMIT 1', [lang]);
    if (!rows.length) throw new Error(`Language not found: ${lang}`);
    return rows[0].id;
}

export const getUI = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    // ui / hero / about / prompts
    const [rows] = await pool.execute(
        `SELECT key_name, value
     FROM site_strings WHERE lang_id = ?
     AND key_name IN (
       'ui.quote','ui.contactNav','ui.langToggle',
       'hero.title','hero.copy',
       'about.title','about.subtitle','about.copy','about.expanded','about.why',
       'prompts.contactLink','prompts.about','prompts.process','prompts.products',
       'testimonials.title'
     )`, [langId]
    );

    const map = Object.fromEntries(rows.map(r => [r.key_name, r.value]));

    // about list items
    const [aboutList] = await pool.execute(
        `SELECT alt.text_value FROM about_list_items ali
     JOIN about_list_item_translations alt ON alt.item_id = ali.id AND alt.lang_id = ?
     ORDER BY ali.position ASC`, [langId]
    );

    res.json({
        ui: {
            quote: map['ui.quote'] || 'Get Quote',
            contactNav: map['ui.contactNav'] || 'Contact',
            langToggle: map['ui.langToggle'] || 'हिं',
        },
        hero: {
            title: map['hero.title'] || '',
            copy: map['hero.copy'] || ''
        },
        about: {
            title: map['about.title'] || '',
            subtitle: map['about.subtitle'] || '',
            copy: map['about.copy'] || '',
            expanded: map['about.expanded'] || '',
            why: map['about.why'] || '',
            list: aboutList.map(x => x.text_value)
        },
        prompts: {
            contactLink: map['prompts.contactLink'] || '',
            about: map['prompts.about'] || '',
            process: map['prompts.process'] || '',
            products: map['prompts.products'] || ''
        },
        testimonialsTitle: map['testimonials.title'] || 'What Our Clients Say'
    });
});
