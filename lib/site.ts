// Every link the site points to, in one place.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://portfoliai.online";

export const GITHUB_ORG_URL = "https://github.com/videres-labs";

// The Discord server's invite link. If it is empty, the Discord buttons are left out of the page.
export const DISCORD_URL = "https://discord.gg/aXRVyfQF8g";

// TODO: the app's releases, once they are public:
// "https://github.com/videres-labs/videres_wealth/releases/latest".
// While it is empty, the page says the app is coming.
export const APP_DOWNLOAD_URL = "";

// The project the newsletter's addresses go to, the app's own (videres_wealth, tool/newsletter.sql),
// and its publishable key: public by design, all it allows is adding an address. Without both, the
// section is left out of the page.
export const NEWSLETTER_URL = process.env.NEXT_PUBLIC_NEWSLETTER_URL || "";
export const NEWSLETTER_KEY = process.env.NEXT_PUBLIC_NEWSLETTER_KEY || "";
