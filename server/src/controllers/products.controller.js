import { pool } from '../db/pool.js';
import { asyncHandler, jsonOk } from '../utils/http.js';

async function getLangId(lang) {
    const [rows] = await pool.execute(
        'SELECT id FROM languages WHERE code = ? LIMIT 1', [lang]
    );
    if (!rows.length) throw new Error(`Language not found: ${lang}`);
    return rows[0].id;
}

export const getProductsSection = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    const [sec] = await pool.execute(
        `SELECT key_name, value
     FROM products_section_strings
     WHERE lang_id = ?`, [langId]
    );
    const secMap = Object.fromEntries(sec.map(s => [s.key_name, s.value]));

    const [filters] = await pool.execute(
        `SELECT pft.label
     FROM product_filters pf
     JOIN product_filter_translations pft
       ON pft.filter_id = pf.id AND pft.lang_id = ?
     ORDER BY pf.position ASC`, [langId]
    );

    jsonOk(res, {
        productsTitle: secMap.title || '',
        productsCopy: secMap.copy || '',
        viewAll: secMap.viewAll || '',
        productFilters: filters.map(f => f.label)
    });
});

export const getProducts = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    // Base products with localized title/desc
    const [rows] = await pool.execute(
        `SELECT p.product_key AS id, p.category_key AS category, p.img,
            pt.title, pt.description AS \`desc\`,
            p.id AS product_id
     FROM products p
     JOIN product_translations pt
       ON pt.product_id = p.id AND pt.lang_id = ?
     ORDER BY p.product_key`, [langId]
    );

    // Fetch tags for all products in one query
    const productIds = rows.map(r => r.product_id);
    let tagsByProductId = {};
    if (productIds.length) {
        const [tags] = await pool.query(
            `SELECT t.product_id, t.position, ttt.label
       FROM product_tags t
       JOIN product_tag_translations ttt
         ON ttt.tag_id = t.id AND ttt.lang_id = ?
       WHERE t.product_id IN (${productIds.map(() => '?').join(',')})
       ORDER BY t.product_id, t.position ASC`,
            [langId, ...productIds]
        );
        for (const tg of tags) {
            if (!tagsByProductId[tg.product_id]) tagsByProductId[tg.product_id] = [];
            tagsByProductId[tg.product_id].push(tg.label);
        }
    }

    const data = rows.map(r => ({
        id: r.id,
        category: r.category,
        img: r.img,
        title: r.title,
        tags: tagsByProductId[r.product_id] || [],
        desc: r.desc
    }));

    jsonOk(res, data);
});
