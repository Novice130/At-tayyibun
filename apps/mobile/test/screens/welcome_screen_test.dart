import 'package:at_tayyibun/screens/welcome_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<Rect> _createAccountRect(WidgetTester tester, Size screen) async {
  tester.view.physicalSize = screen;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);

  await tester.pumpWidget(const MaterialApp(home: WelcomeScreen()));
  await tester.pump();

  return tester.getRect(find.widgetWithText(FilledButton, 'Create Account'));
}

void main() {
  testWidgets('tablet: content sits in a narrow column at the bottom',
      (tester) async {
    // iPad Pro 13" portrait, in points.
    const screen = Size(1032, 1376);
    final button = await _createAccountRect(tester, screen);

    expect(button.width, lessThanOrEqualTo(560));
    expect(button.center.dx, closeTo(screen.width / 2, 1));
    // Below the hero, not stranded in the top half with a blank screen under it.
    expect(button.top, greaterThan(screen.height * 0.75));
  });

  testWidgets('phone: content keeps its top-down layout', (tester) async {
    // iPhone 17 Pro Max, in points.
    const screen = Size(440, 956);
    final button = await _createAccountRect(tester, screen);

    expect(button.width, screen.width - 40);
    expect(button.bottom, lessThan(screen.height));
  });
}
