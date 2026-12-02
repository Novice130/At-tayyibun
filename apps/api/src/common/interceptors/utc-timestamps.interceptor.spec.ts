import { CallHandler, ExecutionContext } from '@nestjs/common';
import { lastValueFrom, of } from 'rxjs';
import { toUtcTimestamps, UtcTimestampsInterceptor } from './utc-timestamps.interceptor';

describe('toUtcTimestamps', () => {
  it('marks a zone-less Postgres timestamp as UTC', () => {
    expect(toUtcTimestamps('2026-12-02 18:30:55.084')).toBe('2026-12-02T18:30:55.084Z');
  });

  it('handles whole seconds and microseconds', () => {
    expect(toUtcTimestamps('2026-12-02 18:30:55')).toBe('2026-12-02T18:30:55Z');
    expect(toUtcTimestamps('2026-12-02 18:30:55.123456')).toBe('2026-12-02T18:30:55.123456Z');
  });

  it('reads the result as the same instant in any time zone', () => {
    const out = toUtcTimestamps('2026-12-02 18:30:55.084') as string;
    expect(new Date(out).getTime()).toBe(Date.UTC(2026, 11, 2, 18, 30, 55, 84));
  });

  it('leaves values that already carry a zone, dates and other strings alone', () => {
    for (const s of [
      '2026-12-02T18:30:55.084Z',
      '2026-12-02T18:30:55+05:00',
      '2026-12-02 18:30:55+00',
      '1998-04-01',
      'hello 2026-12-02 18:30:55 world',
      '',
    ]) {
      expect(toUtcTimestamps(s)).toBe(s);
    }
  });

  it('walks nested objects and arrays without touching other types', () => {
    const when = new Date(0);
    const input = {
      createdAt: '2026-12-02 18:30:55.084',
      count: 3,
      ok: true,
      none: null,
      missing: undefined,
      when,
      items: [{ expiresAt: '2026-12-09 18:30:55.084', dob: '1998-04-01' }],
    };
    expect(toUtcTimestamps(input)).toEqual({
      createdAt: '2026-12-02T18:30:55.084Z',
      count: 3,
      ok: true,
      none: null,
      missing: undefined,
      when,
      items: [{ expiresAt: '2026-12-09T18:30:55.084Z', dob: '1998-04-01' }],
    });
  });

  it('does not mutate its input', () => {
    const input = { createdAt: '2026-12-02 18:30:55.084' };
    toUtcTimestamps(input);
    expect(input.createdAt).toBe('2026-12-02 18:30:55.084');
  });

  it('passes buffers and class instances through as they are', () => {
    const buf = Buffer.from('x');
    class Thing {
      at = '2026-12-02 18:30:55.084';
    }
    const thing = new Thing();
    expect(toUtcTimestamps(buf)).toBe(buf);
    expect(toUtcTimestamps(thing)).toBe(thing);
  });
});

describe('UtcTimestampsInterceptor', () => {
  it('rewrites the handler result', async () => {
    const interceptor = new UtcTimestampsInterceptor();
    const next: CallHandler = { handle: () => of({ createdAt: '2026-12-02 18:30:55.084' }) };
    const result = await lastValueFrom(interceptor.intercept({} as ExecutionContext, next));
    expect(result).toEqual({ createdAt: '2026-12-02T18:30:55.084Z' });
  });
});
