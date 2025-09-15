import { pool } from '../db/pool.js';
import { asyncHandler, jsonOk } from '../utils/http.js';

async function getLangId(lang) {
    const [rows] = await pool.execute(
        'SELECT id FROM languages WHERE code = ? LIMIT 1', [lang]
    );
    if (!rows.length) throw new Error(`Language not found: ${lang}`);
    return rows[0].id;
}

export const getFooter = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    // Strings
    const [strings] = await pool.execute(
        `SELECT key_name, value
     FROM site_strings
     WHERE lang_id = ? AND key_name IN
       ('footer.about','footer.copyright')`,
        [langId]
    );
    const s = Object.fromEntries(strings.map(x => [x.key_name, x.value]));

    // Socials order
    const [social] = await pool.execute(
        `SELECT key_name FROM footer_social ORDER BY position ASC`
    );

    jsonOk(res, {
        footer: {
            about: s['footer.about'] || '',
            social: social.map(sx => sx.key_name),
            copyright: s['footer.copyright'] || ''
        }
    });
});
