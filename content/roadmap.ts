// The plan, as the homepage's Roadmap section shows it. No dates: a stage is a direction, not a
// promise. Edit this file to move an item along.

export interface RoadmapStage {
  label: string;
  title: string;
  items: string[];
  current?: boolean;
}

export const ROADMAP: RoadmapStage[] = [
  {
    label: "Today",
    title: "Everything on your own device",
    current: true,
    items: [
      "Portfolios with the full analysis and the Italian tax estimate",
      "Strategies, backtests and adoption with drift alerts",
      "Accounts and cards from their statements, budgets and recurring payments",
      "Real estate ledger with mortgages, taxes and OMI market data",
      "Every tax of the year in one page, wealth taxes included",
      "AI assistant on the model you choose, local or a provider's",
      "Encrypted sync between your devices",
    ],
  },
  {
    label: "Next",
    title: "In your hands",
    items: [
      "The first public release, for macOS, Windows and Android",
      "The app on iPhone",
      "Export of all your data in one file",
    ],
  },
  {
    label: "Later",
    title: "Planning across everything you own",
    items: [
      "Saved goals and Monte Carlo projections on investments, cash and property together",
      "A benchmark you choose instead of the synthetic one",
      "Your data available to the AI clients you already use, under your consent",
      "Appointments and payments with advisors, inside the app",
    ],
  },
];
