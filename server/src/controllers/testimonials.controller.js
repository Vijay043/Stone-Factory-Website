import { pool } from '../db/pool.js';
import { asyncHandler, jsonOk } from '../utils/http.js';

async function getLangId(lang) {
    const [rows] = await pool.execute(
        'SELECT id FROM languages WHERE code = ? LIMIT 1', [lang]
    );
    if (!rows.length) throw new Error(`Language not found: ${lang}`);
    return rows[0].id;
}

export const getTestimonials = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    const [rows] = await pool.execute(
        `SELECT t.img, t.stars, tt.name, tt.role, tt.quote
     FROM testimonials t
     JOIN testimonial_translations tt
       ON tt.testimonial_id = t.id AND tt.lang_id = ?
     ORDER BY t.id ASC`, [langId]
    );

    jsonOk(res, rows.map(r => ({
        img: r.img,
        stars: Number(r.stars),
        name: r.name,
        role: r.role,
        quote: r.quote
    })));
});
