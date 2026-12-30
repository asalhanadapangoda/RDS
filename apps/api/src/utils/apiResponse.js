export class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR', details = null) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;
  }
}

export function sendSuccess(res, data, meta = null, statusCode = 200) {
  const payload = {
    success: true,
    data,
    ...(meta ? { meta } : {}),
    requestId: res.req?.requestId,
  };
  return res.status(statusCode).json(payload);
}

export function sendCreated(res, data, meta = null) {
  return sendSuccess(res, data, meta, 201);
}

export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
