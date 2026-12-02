import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Every timestamp column is `timestamp without time zone` in Drizzle's string
// mode, so rows come back as "2026-12-02 18:30:55.084": UTC (the database
// session zone) but with no zone marker. Browsers and Dart read such a string
// as local time, which shifts "5 minutes ago" by the viewer's UTC offset, and
// Safari refuses the space form outright.
const NAIVE_TIMESTAMP = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?)$/;

/**
 * Returns a copy of `value` in which every zone-less timestamp string is
 * rewritten as ISO-8601 UTC ("2026-12-02T18:30:55.084Z"). Strings with a zone,
 * plain dates ("1998-04-01") and anything that is not a plain object or array
 * pass through unchanged. A free-text field that consists of exactly such a
 * timestamp would be rewritten too; no field of that shape exists today.
 */
export function toUtcTimestamps(value: unknown): unknown {
  if (typeof value === 'string') {
    const m = NAIVE_TIMESTAMP.exec(value);
    return m ? `${m[1]}T${m[2]}Z` : value;
  }
  if (Array.isArray(value)) return value.map(toUtcTimestamps);
  if (value !== null && typeof value === 'object') {
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) return value;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = toUtcTimestamps(v);
    return out;
  }
  return value;
}

/** Sends every API timestamp as an unambiguous UTC instant. */
@Injectable()
export class UtcTimestampsInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(map(toUtcTimestamps));
  }
}
