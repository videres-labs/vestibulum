// The site's pictures, taken by videres_wealth's own harness (its tool/screenshots/), on invented
// people, securities and prices. scripts/screenshots.sh puts this file there, runs it and takes it away.
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:videres_wealth/features/lab/lab_tools.dart';
import 'package:videres_wealth/router.dart';

import 'app.dart';
import 'investor.dart';
import 'investor_pictures.dart';
import 'stage.dart';

void main() {
  prepare();
  tearDownAll(() => Future<void>.delayed(const Duration(milliseconds: 500), () => exit(0)));
  testWidgets('the site', (tester) async {
    final (app, emma) = await investorApp(tester);
    Future<void> shot(String name, String route, {double scroll = 0}) async {
      // Once for its figures to be read, once pictured with them.
      await pictured(tester, route);
      await save(tester, name, [await pictured(tester, route, scroll: scroll)]);
    }

    await onStage(tester, app, desktop, () async {
      await shot('desktop-net-worth', wealthOverviewRoute);
      await shot('desktop-investments', wealthPortfolioRoute(emma.longTerm));
      await shot('desktop-spending', walletBudgetsRoute(null));
      await shot('desktop-real-estate', propertyRoute(emma.flat), scroll: 645);
      await shot('desktop-assistant', chatConversationRoute(shownConversation));
      resize(tester, phone);
      await shot('phone-net-worth', wealthOverviewRoute);
      await shot('phone-investments', wealthPortfolioRoute(emma.longTerm));
      await shot('phone-spending', walletsRoute);
      await shot('phone-real-estate', realEstateRoute);
      await shot('phone-performance', wealthPortfolioRoute(emma.longTerm), scroll: 520);
      await shot('phone-budgets', walletBudgetsRoute(null));
      await shot('phone-taxes', wealthTaxesRoute);
      await shot('phone-stress-test', labToolRoute(LabTool.stress, emma.longTerm));
      await shot('phone-projection', labToolRoute(LabTool.projection, emma.longTerm));
    });
  }, timeout: const Timeout(Duration(minutes: 8)));
}
