import crypto from 'crypto';

export function requestContext(req, res, next) {
  const requestId = req.get('X-Request-Id') || crypto.randomUUID();
  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);
  return next();
}

export function requireJson(req, res, next) {
  if (!req.is('application/json')) {
    return res.status(415).json({
      error: 'Content-Type must be application/json'
    });
  }
  return next();
}

export function validatePreview(req, res, next) {
  const title = req.body?.title;

  if (typeof title !== 'string' || title.trim().length === 0) {
    return res.status(422).json({
      error: 'Field "title" must be a non-empty string'
    });
  }

  res.locals.preview = { title: title.trim() };
  return next();
}
