import { pool } from '../db/pool.js';
import { asyncHandler, jsonOk } from '../utils/http.js';

async function getLangId(lang) {
    const [rows] = await pool.execute(
        'SELECT id FROM languages WHERE code = ? LIMIT 1', [lang]
    );
    if (!rows.length) throw new Error(`Language not found: ${lang}`);
    return rows[0].id;
}

export const getContact = asyncHandler(async (req, res) => {
    const { lang } = req.params;
    const langId = await getLangId(lang);

    // Strings
    const [strings] = await pool.execute(
        `SELECT key_name, value
     FROM site_strings
     WHERE lang_id = ? AND key_name IN
       ('contact.heading','contact.sub','contact.address','contact.formHeading')`,
        [langId]
    );
    const s = Object.fromEntries(strings.map(x => [x.key_name, x.value]));

    // Channels
    const [phones] = await pool.execute(
        `SELECT value FROM contact_channels
     WHERE type='phone' ORDER BY position ASC`
    );
    const [emails] = await pool.execute(
        `SELECT value FROM contact_channels
     WHERE type='email' ORDER BY position ASC`
    );

    // Form labels
    const [fields] = await pool.execute(
        `SELECT cff.field_key, cfft.label
     FROM contact_form_fields cff
     JOIN contact_form_field_translations cfft
       ON cfft.field_id = cff.id AND cfft.lang_id = ?
     ORDER BY cff.id ASC`, [langId]
    );

    const form = {};
    for (const f of fields) form[f.field_key] = f.label;

    jsonOk(res, {
        contact: {
            heading: s['contact.heading'] || '',
            sub: s['contact.sub'] || '',
            address: s['contact.address'] || '',
            formHeading: s['contact.formHeading'] || '',
            phone: phones.map(p => p.value),
            email: emails.map(e => e.value),
            form
        }
    });
});

export const submitContact = asyncHandler(async (req, res) => {
    const {
        name = '', email = '', phone = '',
        company = '', product = '', quantity = '',
        details = ''
    } = req.body;

    await pool.execute(
        `INSERT INTO contact_requests (name, email, phone, company, product, quantity, details)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [name, email, phone, company, product, quantity, details]
    );

    jsonOk(res, { message: 'Contact request submitted successfully.' });
});