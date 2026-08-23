import helmet from 'helmet';

// Apply security‑related HTTP headers using helmet
export const securityHeaders = (req, res, next) => {
  helmet()(req, res, next);
};
