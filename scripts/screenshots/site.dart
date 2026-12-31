// The site's pictures, taken by videres_wealth's own harness (its tool/screenshots/), on invented
// people, securities and prices. scripts/screenshots.sh puts this file there, runs it and takes it away.
import 'dart:io';
import 'dart:ui' show Size;

import 'package:flutter/material.dart' show Scaffold;
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';
import 'package:videres_wealth/features/strategies/models/adopted_strategy.dart';
import 'package:videres_wealth/features/strategies/models/strategy_params.dart';
import 'package:videres_wealth/features/strategies/strategies_providers.dart';
import 'package:videres_wealth/router.dart';

import '../../test/support/settle.dart';
import 'advisor_pictures.dart';
import 'app.dart';
import 'invented_market.dart';
import 'investor.dart';
import 'investor_pictures.dart';
import 'stage.dart';

Future<void> _shot(WidgetTester tester, String name, String route, {double scroll = 0}) async {
  // Once for its figures to be read, once pictured with them.
  await pictured(tester, route);
  await save(tester, name, [await pictured(tester, route, scroll: scroll)]);
}

/// A strategy on the invented securities, as the builder would send it: what it starts with and adds
/// each month are the builder's own first figures.
StrategyParams _strategy(Map<Invented, double> weights) => StrategyParams(
  targets: [
    for (final MapEntry(key: i, value: pct) in weights.entries)
      AssetTarget(
        StrategyAsset(
          listingId: i.listing.listingId,
          ticker: i.ticker,
          isin: i.isin,
          assetId: null,
          exchangeMic: i.listing.mic,
          name: i.name,
          currency: i.currency,
        ),
        pct,
      ),
  ],
  initialAmount: 10000,
  rebalancing: const StrategyRebalancing(
    mode: 'calendar',
    frequency: 'annual',
    thresholdPct: null,
    relativeThresholdPct: null,
  ),
  contributions: const StrategyCashFlow(
    enabled: true,
    amount: 200,
    amountType: 'fixed',
    frequency: 'monthly',
    allocation: 'target',
  ),
  withdrawals: const StrategyCashFlow(enabled: false, amount: 0, amountType: 'fixed', frequency: 'annual'),
  costs: const StrategyCosts(commissionPct: 0, fixedFee: 1, spreadPct: 0.1),
);

/// The strategies compared in the pictures: short names, the comparison's rows cut long ones.
final _strategies = {
  'Balanced': _strategy({world: 60, bonds: 40}),
  'Growth': _strategy({world: 80, emerging: 10, bonds: 10}),
  'Cautious': _strategy({world: 25, bonds: 75}),
};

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
      await _shot(tester, 'phone-strategy', strategyBuilderRoute);
      // Three strategies backtested on the invented prices, then side by side as Strategies opens them.
      final source = ProviderScope.containerOf(
        tester.element(find.byType(Scaffold).last),
      ).read(strategiesSourceProvider);
      final compared = <({String uuid, String name})>[];
      for (final MapEntry(key: name, value: strategy) in _strategies.entries) {
        final backtest = (await tester.runAsync(() => source.createBacktest(name, strategy)))!;
        compared.add((uuid: backtest.uuid, name: name));
      }
      await pictured(tester, strategiesRoute);
      GoRouter.of(tester.element(find.byType(Scaffold).last)).push(strategiesCompareRoute, extra: compared);
      await settle(tester, rounds: 60);
      await save(tester, 'phone-compare', [await drawn(tester, pictureScale)]);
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
