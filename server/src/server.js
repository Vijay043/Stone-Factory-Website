import dotenv from 'dotenv';
import app from './app.js';
import { pool } from './db/pool.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function start() {
    try {
        // Test DB connection
        const conn = await pool.getConnection();
        await conn.ping();
        conn.release();
        console.log('✅ DB connected');

        app.listen(PORT, () => {
            console.log(`🚀 Server listening on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('❌ DB connection failed:', err.message);
        process.exit(1);
    }
}

start();
