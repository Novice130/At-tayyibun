import 'package:at_tayyibun/models/info_request.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('parseApiTimestamp', () {
    final expected = DateTime.utc(2026, 12, 2, 18, 30, 55, 84);

    test('reads a zone-less API timestamp as UTC', () {
      // What the API sends for `timestamp without time zone` columns.
      final t = parseApiTimestamp('2026-12-02 18:30:55.084');
      expect(t, expected);
      expect(t!.isUtc, isTrue);
      expect(parseApiTimestamp('2026-12-02T18:30:55.084'), expected);
    });

    test('honours an explicit zone', () {
      expect(parseApiTimestamp('2026-12-02T18:30:55.084Z'), expected);
      expect(parseApiTimestamp('2026-12-03T00:00:55.084+05:30'), expected);
      expect(parseApiTimestamp('2026-12-02 12:30:55.084-0600'), expected);
    });

    test('returns null for missing or garbage values', () {
      expect(parseApiTimestamp(null), isNull);
      expect(parseApiTimestamp(''), isNull);
      expect(parseApiTimestamp('soon'), isNull);
    });
  });

  test('InfoRequest.fromJson reads createdAt and expiresAt as UTC', () {
    final r = InfoRequest.fromJson({
      'id': 'r1',
      'status': 'PENDING',
      'createdAt': '2026-12-02 18:30:55.084',
      'expiresAt': '2026-12-05 18:30:55.084',
    }, partyKey: 'target');
    expect(r.createdAt, DateTime.utc(2026, 12, 2, 18, 30, 55, 84));
    expect(r.expiresAt, DateTime.utc(2026, 12, 5, 18, 30, 55, 84));
  });
}
