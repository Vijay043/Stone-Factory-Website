export const asyncHandler = fn => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

export function jsonOk(res, data) {
    return res.status(200).json(data);
}

export function httpErrorHandler(err, req, res, _next) {
    console.error('Error:', err);
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Internal Server Error' });
}
