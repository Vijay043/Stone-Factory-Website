import { pool } from '../db/pool.js';
import { asyncHandler, jsonOk } from '../utils/http.js';

async function getLangId(lang) {
    const [rows] = await pool.execute(
        'SELECT id FROM languages WHERE code = ? LIMIT 1', [lang]
    );
    if (!rows.length) throw new Error(`Language not found: ${lang}`);
    return rows[0].id;
}

export const getProcess = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    // title & copy
    const [strings] = await pool.execute(
        `SELECT key_name, value
     FROM process_section_strings
     WHERE lang_id = ?`, [langId]
    );
    const byKey = Object.fromEntries(strings.map(s => [s.key_name, s.value]));

    // steps
    const [steps] = await pool.execute(
        `SELECT ps.icon, pst.title, pst.description AS \`desc\`
     FROM process_steps ps
     JOIN process_step_translations pst
       ON pst.process_step_id = ps.id AND pst.lang_id = ?
     ORDER BY ps.position ASC`, [langId]
    );

    jsonOk(res, {
        processTitle: byKey.title || '',
        processCopy: byKey.copy || '',
        processSteps: steps
    });
});
