import { pool } from '../db/pool.js';
import { asyncHandler, jsonOk } from '../utils/http.js';

async function getLangId(lang) {
    const [rows] = await pool.execute(
        'SELECT id FROM languages WHERE code = ? LIMIT 1',
        [lang]
    );
    if (!rows.length) throw new Error(`Language not found: ${lang}`);
    return rows[0].id;
}

export const getNav = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    const [rows] = await pool.execute(
        `SELECT n.route_key, nit.label
     FROM nav_items n
     JOIN nav_item_translations nit
       ON nit.nav_item_id = n.id AND nit.lang_id = ?
     ORDER BY n.position ASC`, [langId]
    );

    // UI expects an array of labels in order
    const nav = rows.map(r => r.label);
    jsonOk(res, { nav });
});
