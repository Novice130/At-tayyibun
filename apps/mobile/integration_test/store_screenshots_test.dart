// Drives the dev app through the screens used for store screenshots.
//
// It doesn't capture anything itself: at each screen it prints `SHOT:<name>`
// and holds still for a few seconds, so a script watching the output can run
// `xcrun simctl io <udid> screenshot` (which includes the status bar, unlike
// an in-app capture). See "Store screenshots" in README.md.
//
//   flutter test integration_test/store_screenshots_test.dart -d <udid> \
//     --flavor dev --dart-define=STORE_SCREENSHOTS=true \
//     --dart-define=SHOT_EMAIL=... --dart-define=SHOT_PASSWORD=...
//
// Staging seed accounts only: never point this at production.
import 'package:at_tayyibun/main.dart' as app;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';

const _email = String.fromEnvironment('SHOT_EMAIL');
const _password = String.fromEnvironment('SHOT_PASSWORD');
const _hold = Duration(seconds: 5);

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  /// Pumps real frames for [d] (network images and spinners keep
  /// pumpAndSettle from ever settling).
  Future<void> idle(WidgetTester tester, Duration d) async {
    final end = DateTime.now().add(d);
    while (DateTime.now().isBefore(end)) {
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> waitFor(WidgetTester tester, Finder finder,
      {Duration timeout = const Duration(seconds: 30)}) async {
    final end = DateTime.now().add(timeout);
    while (finder.evaluate().isEmpty) {
      if (DateTime.now().isAfter(end)) {
        throw TestFailure('Timed out waiting for $finder');
      }
      await tester.pump(const Duration(milliseconds: 200));
    }
  }

  Future<void> shot(WidgetTester tester, String name) async {
    await idle(tester, const Duration(seconds: 3)); // images, animations
    // ignore: avoid_print
    print('SHOT:$name');
    await idle(tester, _hold);
  }

  testWidgets('store screenshots', (tester) async {
    expect(_email, isNotEmpty, reason: 'pass --dart-define=SHOT_EMAIL');
    expect(_password, isNotEmpty, reason: 'pass --dart-define=SHOT_PASSWORD');

    await app.main();
    final signInButton = find.text('Sign In to Account');
    // Signed out (welcome) or still signed in from a previous run (browse).
    await waitFor(
      tester,
      find.byWidgetPredicate((w) =>
          w is Text && (w.data == 'Sign In to Account' || w.data == 'Browse')),
      timeout: const Duration(seconds: 60),
    );
    if (signInButton.evaluate().isNotEmpty) {
      await shot(tester, '01-welcome');

      await tester.tap(signInButton);
      await waitFor(tester, find.widgetWithText(TextFormField, 'Email'));
      await tester.enterText(
          find.widgetWithText(TextFormField, 'Email'), _email);
      await tester.enterText(
          find.widgetWithText(TextFormField, 'Password'), _password);
      // The password field's done action submits the form.
      await tester.testTextInput.receiveAction(TextInputAction.done);
    }

    // Browse
    final card = find.descendant(
        of: find.byType(SliverGrid), matching: find.byType(InkWell));
    await waitFor(tester, find.text('Browse'));
    await idle(tester, const Duration(seconds: 8)); // avatar images
    await shot(tester, '02-browse');

    // Profile detail: the first card.
    await waitFor(tester, card);
    await tester.tap(card.first);
    await waitFor(tester, find.text('About'));
    await shot(tester, '03-profile');

    // Send a request so the Requests tab has something to show.
    final send = find.text('Request Contact Info');
    if (send.evaluate().isNotEmpty) {
      // Bring it clear of the bottom bar before tapping.
      await tester.dragUntilVisible(
          send, find.byType(Scrollable).first, const Offset(0, -300));
      await tester.drag(
          find.byType(Scrollable).first, const Offset(0, -300));
      await idle(tester, const Duration(milliseconds: 500));
      await tester.tap(send);
      await waitFor(tester, find.textContaining('Cancel'));
      await idle(tester, const Duration(seconds: 1));
    }
    await tester.pageBack();
    await idle(tester, const Duration(seconds: 1));

    // Requests: the outgoing tab holds the request just sent.
    await tester.tap(find.text('Requests').last);
    await waitFor(tester, find.text('Outgoing'));
    await idle(tester, const Duration(seconds: 1)); // page transition
    await tester.tap(find.text('Outgoing'));
    await shot(tester, '04-requests');

    // My profile
    await tester.tap(find.text('Profile').last);
    await shot(tester, '05-my-profile');
  });
}
