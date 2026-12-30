import crypto from 'node:crypto';

export function requestIdMiddleware(req, res, next) {
  const incoming = req.get('x-request-id');
  const id =
    incoming && /^[a-zA-Z0-9_-]{8,64}$/.test(incoming) ? incoming : crypto.randomUUID();
  req.requestId = id;
  res.setHeader('X-Request-Id', id);
  next();
}
