import type { Request, Response } from 'express';
import { rejectForeignOrigin } from './foreign-origin';

function run(origin: string | undefined) {
  const req = { headers: origin === undefined ? {} : { origin } } as Request;
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn().mockReturnThis() };
  const next = jest.fn();
  rejectForeignOrigin(['https://attayyibun.com'])(req, res as unknown as Response, next);
  return { res, next };
}

describe('rejectForeignOrigin', () => {
  it('lets a request with no Origin through (native app, curl)', () => {
    const { res, next } = run(undefined);
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('lets the web app origin through', () => {
    const { res, next } = run('https://attayyibun.com');
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it.each(['https://evil.example', 'https://www.attayyibun.com', 'null', 'http://attayyibun.com'])(
    'answers 403 for %s',
    (origin) => {
      const { res, next } = run(origin);
      expect(next).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({ statusCode: 403, message: 'Origin not allowed' });
    },
  );
});
