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

export const getTrust = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    const [rows] = await pool.execute(
        `SELECT tst.number_str, tst.label
     FROM trust_stats ts
     JOIN trust_stat_translations tst
       ON tst.trust_stat_id = ts.id AND tst.lang_id = ?
     ORDER BY ts.position ASC`, [langId]
    );

    const trustNumbers = rows.map(r => r.number_str);
    const trustLabels = rows.map(r => r.label);
    jsonOk(res, { trustNumbers, trustLabels });
});
