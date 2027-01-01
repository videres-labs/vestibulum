// The site's pictures, taken by videres_wealth's own harness (its tool/screenshots/), on invented
// people, securities and prices. scripts/screenshots.sh puts this file there, runs it and takes it away.
import 'dart:io';
import 'dart:ui' show Size;

import 'package:flutter/material.dart' show Scaffold;
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_riverpod/misc.dart' show Override;
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';
import 'package:videres_wealth/features/journal/journal_providers.dart';
import 'package:videres_wealth/features/journal/models/article.dart';
import 'package:videres_wealth/features/news/models/news_feed.dart';
import 'package:videres_wealth/features/news/models/news_item.dart';
import 'package:videres_wealth/features/news/news_providers.dart';
import 'package:videres_wealth/features/strategies/models/adopted_strategy.dart';
import 'package:videres_wealth/features/strategies/models/strategy_params.dart';
import 'package:videres_wealth/features/strategies/strategies_providers.dart';
import 'package:videres_wealth/router.dart';

import '../../test/support/page_sources.dart' show PageJournal;
import '../../test/support/settle.dart';
import 'advisor_pictures.dart';
import 'app.dart';
import 'invented_market.dart';
import 'investor.dart';
import 'investor_pictures.dart';
import 'stage.dart';
import 'written_answers.dart';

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

/// The investor's app with one provider of ours in place of the app's: the harness takes an override as
/// the assistant's answers alone, which these pictures don't ask for.
class _With implements WrittenAnswers {
  const _With(this.override);

  // No @override here: the field's name hides the annotation's.
  final Override override;

  Object? noSuchMethod(Invocation invocation) => throw UnsupportedError('No answer in these pictures.');
}

/// A single share's page, among everything held.
final _chips = wealthAssetRoute(null, asset: chips.listing.listingId, assetId: chips.listing.instrumentId);

/// Days before the pictures are taken, at nine in the morning.
DateTime _ago(int days) => today.subtract(Duration(days: days)).add(const Duration(hours: 9));

ArticleSummary _article(
  int n,
  String title,
  String dek, {
  required String author,
  required String category,
  required int ago,
  required int minutes,
  required int applause,
  required int comments,
  bool advisor = false,
  bool saved = false,
  bool applauded = false,
}) => ArticleSummary(
  uuid: 'article-$n',
  slug: 'article-$n',
  author: ArticleAuthor(
    kind: advisor ? 'advisor' : 'user',
    displayName: author,
    pubkey: '$n'.padLeft(64, '0'),
    followed: true,
  ),
  status: 'published',
  title: title,
  dek: dek,
  category: category,
  language: 'en',
  readMinutes: minutes,
  publishedAt: _ago(ago),
  applauseCount: applause,
  applauded: applauded,
  commentCount: comments,
  saved: saved,
  origin: 'network',
);

/// The Journal's articles: invented, as their authors are.
final _articles = [
  _article(
    1,
    'What a 20% fall taught me about my own plan',
    'I had written down what I would do. Then it happened, and I nearly did the opposite.',
    author: 'Marta Lindqvist',
    category: 'risk',
    ago: 1,
    minutes: 6,
    applause: 148,
    comments: 23,
    saved: true,
    applauded: true,
  ),
  _article(
    2,
    'Rebalancing once a year is enough for most of us',
    'Monthly, yearly or by thresholds: the same portfolio kept three ways, costs included.',
    author: 'Laura Bennett',
    category: 'strategy',
    ago: 2,
    minutes: 8,
    applause: 96,
    comments: 14,
    advisor: true,
  ),
  _article(
    3,
    'The real yield of a flat you rent out',
    'Empty months, repairs, taxes and the mortgage: what is left of the rent, line by line.',
    author: 'Paolo Ferri',
    category: 'real_estate',
    ago: 4,
    minutes: 7,
    applause: 81,
    comments: 19,
  ),
  _article(
    4,
    'How much cash is too much?',
    'An emergency fund has a size. Past it, the savings account is a choice like any other.',
    author: 'Ines Moreau',
    category: 'personal_finance',
    ago: 5,
    minutes: 4,
    applause: 64,
    comments: 11,
    saved: true,
  ),
  _article(
    5,
    'Small costs, long years',
    'Half a point a year looks like nothing. Over thirty years it is a car.',
    author: 'Jonas Weber',
    category: 'costs',
    ago: 7,
    minutes: 5,
    applause: 52,
    comments: 6,
  ),
];

NewsItem _story(String topic, String source, String title, String description, {int ago = 0}) => NewsItem(
  topic: topic,
  source: source,
  title: title,
  description: description,
  publishedAt: _ago(ago),
  url: 'https://example.com/${title.hashCode}',
);

/// The news: invented stories on the invented companies, by papers that don't exist.
class _InventedNews extends NewsFeedNotifier {
  _InventedNews() : super(const AllNews());

  @override
  Future<NewsFeed> build() async => NewsFeed(
    read: [
      NewsPage(const NewsPeriod.today(), [
        _story(
          'Technology',
          'The Meridian Post',
          'Northlight Semiconductors raises its outlook on demand for sensors',
          'The chip maker now expects sales to grow faster than it said in the autumn.',
        ),
        _story(
          'Energy',
          'Harbour Daily',
          'Aurora Energia to build two wind farms off the coast',
          'Works start in spring; the company confirms its dividend.',
        ),
        _story(
          'Markets',
          'The Ledger Review',
          'Shares edge higher in a quiet session as investors wait for earnings',
          'Technology leads the gains, bonds are little changed.',
        ),
        _story(
          'Software',
          'The Meridian Post',
          'Cedar Systems buys a smaller rival to grow in Europe',
          'The deal, paid in cash, is expected to close by the summer.',
        ),
        _story(
          'Funds',
          'Harbour Daily',
          'Meridian cuts the fees of its global equity fund',
          'Savers in the fund will pay less from next month.',
        ),
      ]),
    ],
    hasMore: false,
  );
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
      await _shot(tester, 'desktop-assets', _chips);
      await _shot(tester, 'desktop-assistant', chatConversationRoute(shownConversation));
      resize(tester, phone);
      await _shot(tester, 'phone-net-worth', wealthOverviewRoute);
      await _shot(tester, 'phone-investments', wealthPortfolioRoute(emma.longTerm));
      await _shot(tester, 'phone-spending', walletsRoute);
      await _shot(tester, 'phone-real-estate', realEstateRoute);
      await _shot(tester, 'phone-assets', _chips, scroll: 385);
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

  // The Journal and the news read the network: each with its own invented source in its place.
  for (final (name, route, override) in [
    ('journal', journalRoute, journalSourceProvider.overrideWithValue(PageJournal(listed: _articles))),
    ('news', newsRoute, newsFeedProvider.overrideWith2((_) => _InventedNews())),
  ]) {
    testWidgets('the $name', (tester) async {
      final (app, _) = await investorApp(tester, answers: _With(override));
      await onStage(tester, app, desktop, () async {
        await _shot(tester, 'desktop-$name', route);
        resize(tester, phone);
        await _shot(tester, 'phone-$name', route);
      });
    }, timeout: const Timeout(Duration(minutes: 5)));
  }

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
