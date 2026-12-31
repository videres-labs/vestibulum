// The site's pictures, taken by videres_wealth's own harness (its tool/screenshots/), on invented
// people, securities and prices. scripts/screenshots.sh puts this file there, runs it and takes it away.
import 'dart:io';
import 'dart:ui' show Size;

import 'package:flutter_test/flutter_test.dart';
import 'package:videres_wealth/features/lab/lab_tools.dart';
import 'package:videres_wealth/router.dart';

import '../../test/support/settle.dart';
import 'advisor_pictures.dart';
import 'app.dart';
import 'investor.dart';
import 'investor_pictures.dart';
import 'stage.dart';

Future<void> _shot(WidgetTester tester, String name, String route, {double scroll = 0}) async {
  // Once for its figures to be read, once pictured with them.
  await pictured(tester, route);
  await save(tester, name, [await pictured(tester, route, scroll: scroll)]);
}

void main() {
  prepare();
  tearDownAll(() => Future<void>.delayed(const Duration(milliseconds: 500), () => exit(0)));

  testWidgets('the investor', (tester) async {
    final (app, emma) = await investorApp(tester);
    await onStage(tester, app, desktop, () async {
      await _shot(tester, 'desktop-net-worth', wealthOverviewRoute);
      await _shot(tester, 'desktop-investments', wealthPortfolioRoute(emma.longTerm));
      await _shot(tester, 'desktop-spending', walletBudgetsRoute(null));
      await _shot(tester, 'desktop-real-estate', propertyRoute(emma.flat), scroll: 645);
      await _shot(tester, 'desktop-assistant', chatConversationRoute(shownConversation));
      resize(tester, phone);
      await _shot(tester, 'phone-net-worth', wealthOverviewRoute);
      await _shot(tester, 'phone-investments', wealthPortfolioRoute(emma.longTerm));
      await _shot(tester, 'phone-spending', walletsRoute);
      await _shot(tester, 'phone-real-estate', realEstateRoute);
      await _shot(tester, 'phone-performance', wealthPortfolioRoute(emma.longTerm), scroll: 520);
      await _shot(tester, 'phone-budgets', walletBudgetsRoute(null));
      await _shot(tester, 'phone-property', propertyRoute(emma.flat), scroll: 645);
      await _shot(tester, 'phone-policy', policyRoute);
      await _shot(tester, 'phone-stress-test', labToolRoute(LabTool.stress, emma.longTerm));
    });
  }, timeout: const Timeout(Duration(minutes: 8)));

  testWidgets('the advisor', (tester) async {
    final app = await advisorApp(tester);
    await onStage(tester, app, desktop, () async {
      // A client's page, as their name on the Clients page opens it: the one of its mentions that does.
      await pictured(tester, clientsRoute);
      await pictured(tester, clientsRoute);
      final names = find.text('Daniel Hughes');
      final opened = find.textContaining('Shared by the client', findRichText: true);
      for (var i = 0; i < names.evaluate().length && opened.evaluate().isEmpty; i++) {
        await tester.ensureVisible(names.at(i));
        await settle(tester, rounds: 10);
        await tester.tap(names.at(i), warnIfMissed: false);
        await settle(tester, rounds: 40);
      }
      expect(opened, findsWidgets, reason: "the client's page didn't open");
      // A taller window, for the cards under the banner to be whole.
      resize(tester, const Size(1440, 1120));
      await settle(tester, rounds: 20);
      await save(tester, 'desktop-advisor-client', [await drawn(tester, pictureScale)]);
      resize(tester, phone);
      // Past the register number, on what the advisor offers and manages.
      await _shot(tester, 'phone-advisor-profile', advisorStatementRoute, scroll: 640);
      await _shot(tester, 'phone-advisor-requests', requestsRoute);
      // Past the banner and the requests, on what the clients hold.
      await _shot(tester, 'phone-advisor-clients', clientsRoute, scroll: 430);
    });
  }, timeout: const Timeout(Duration(minutes: 5)));
}
