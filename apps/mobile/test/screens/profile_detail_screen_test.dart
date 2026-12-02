import 'dart:async';

import 'package:at_tayyibun/providers.dart';
import 'package:at_tayyibun/screens/profile_detail_screen.dart';
import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

import '../support/fake_api.dart';

void main() {
  testWidgets('leaving the profile while a request is sending does not throw',
      (tester) async {
    tester.view.physicalSize = const Size(1200, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    final sent = Completer<ResponseBody>();
    var activeFetches = 0;
    final container = ProviderContainer(
      overrides: [
        apiClientProvider.overrideWithValue(fakeApiClient((o) async {
          if (o.method == 'POST' && o.path == '/api/requests') {
            return sent.future;
          }
          if (o.path == '/api/requests/active') {
            activeFetches++;
            return jsonBody(null);
          }
          if (o.path == '/api/profiles/p1') {
            return jsonBody({
              'publicId': 'p1',
              'firstName': 'Ibrahim',
              'age': 30,
              'gender': 'MALE',
              'ethnicity': 'Arab',
            });
          }
          return jsonBody({});
        })),
      ],
    );
    addTearDown(container.dispose);

    await tester.pumpWidget(
      UncontrolledProviderScope(
        container: container,
        child: MaterialApp(
          home: Builder(
            builder: (context) => TextButton(
              onPressed: () => Navigator.of(context).push(MaterialPageRoute<void>(
                builder: (_) => const ProfileDetailScreen(publicId: 'p1'),
              )),
              child: const Text('open'),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('open'));
    await tester.pumpAndSettle();

    // Keep the active-request provider alive so its refresh is observable.
    container.listen(activeRequestProvider, (_, _) {});
    await tester.pump(const Duration(seconds: 1));
    final before = activeFetches;

    final send = find.text('Request Contact Info');
    await tester.ensureVisible(send);
    await tester.tap(send);
    await tester.pump();

    // Back out before the server answers, then let it answer.
    tester.state<NavigatorState>(find.byType(Navigator)).pop();
    await tester.pumpAndSettle();
    sent.complete(jsonBody({'id': 'r1'}, status: 201));
    await tester.pumpAndSettle();
    // Let the refetch the invalidation started run to completion.
    await tester.pump(const Duration(seconds: 1));

    expect(tester.takeException(), isNull);
    // The request lists were still refreshed after the screen went away.
    expect(activeFetches, before + 1);
  });
}
