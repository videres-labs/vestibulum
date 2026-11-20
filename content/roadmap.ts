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
    title: "Open source, on your own machine",
    current: true,
    items: [
      "Portfolios with the full analysis and the Italian tax estimate",
      "Strategies, backtests, catalogue and adoption with drift alerts",
      "Bank accounts with open banking, budgets and recurring payments",
      "Real estate ledger with mortgages, taxes and OMI market data",
      "Every tax of the year in one page, wealth taxes included",
      "AI assistant on the model you choose, local or hosted",
      "One folder and docker compose to install it",
    ],
  },
  {
    label: "Next",
    title: "Easier to run, easier to join",
    items: [
      "Every repository public, with a guide to contributing",
      "The mobile app for iOS and Android",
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
      "Appointments and payments with advisors, inside the platform",
    ],
  },
];
