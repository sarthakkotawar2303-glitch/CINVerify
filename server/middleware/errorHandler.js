export function notFoundHandler(req, res) {
  res.status(404).json({ message: 'Route not found.' });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  console.error('Request failed:', error.message);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
}
