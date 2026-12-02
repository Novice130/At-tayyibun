import type { NextFunction, Request, Response } from 'express';

/**
 * Refuses a browser request from any origin other than the allowed ones with
 * 403. Native clients (the Flutter app, curl) send no Origin and pass. This is
 * the same rule as the CORS origin callback in main.ts, which stays as a second
 * check; running it first turns what used to surface as a 500 (the CORS
 * callback's error reaching Express's default handler) into a clean 403.
 */
export function rejectForeignOrigin(allowedOrigins: readonly string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const origin = req.headers.origin;
    if (origin && !allowedOrigins.includes(origin)) {
      res.status(403).json({ statusCode: 403, message: 'Origin not allowed' });
      return;
    }
    next();
  };
}
