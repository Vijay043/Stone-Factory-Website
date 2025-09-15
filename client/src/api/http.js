const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
}

/**
 * getJsonWithFallback
 * - Tries up to `retries` times with simple backoff
 * - If fails, returns result of localFallback() (sync function)
 */
export async function getJsonWithFallback(path, localFallback, { retries = 2, delay = 400 } = {}) {
    let lastErr;
    for (let i = 0; i <= retries; i++) {
        try {
            const res = await fetch(`${base}${path}`, { headers: { 'Accept': 'application/json' } });
            if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
            return await res.json();
        } catch (err) {
            lastErr = err;
            if (i < retries) await sleep(delay * (i + 1));
        }
    }
    console.warn(`Falling back for ${path}:`, lastErr?.message || lastErr);
    // localFallback must be a function to avoid heavy imports at module load
    return localFallback();
}

export async function postJson(path, body) {
    const res = await fetch(`${base}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(body)
    });
    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`POST ${path} failed: ${res.status} ${text}`);
    }
    return res.json();
}
