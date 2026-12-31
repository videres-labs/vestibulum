# vestibulum

Videres's public homepage (the *vestibulum*, the entrance before a Roman house's atrium):
what the app does, how to get it, the roadmap, the changelog, and the links to GitHub and Discord.
The app is videres_wealth, which runs on the user's device: the site offers no self-hosted install, as
the services aren't public, and says only what that app does.

A [Next.js](https://nextjs.org) static site (`output: "export"`): `next build` writes plain HTML
to `out/`, deployed on Vercel. Nothing runs on a server.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # the site in out/
```

## Editing the content

| What | Where |
| --- | --- |
| A changelog entry | a new file in [`content/changelog/`](content/changelog), `YYYY-MM-DD-slug.md`, with `title`, `date` and optional `tags` in its front matter and Markdown below. The homepage shows the latest three; `/changelog` shows all of them. |
| The roadmap | [`content/roadmap.ts`](content/roadmap.ts): the Today, Next and Later stages and their items. |
| The links (GitHub, Discord, the app's releases) | [`lib/site.ts`](lib/site.ts). The Discord buttons appear once `DISCORD_URL` is set, the app's download once `APP_DOWNLOAD_URL` is ("Coming soon" until then). |
| The sections' text | [`components/home/`](components/home), in the page's order in [`app/page.tsx`](app/page.tsx). |
| The app's pictures | `scripts/screenshots.sh [path to videres_wealth]` takes them all again (`public/images/`): the app itself, on invented data. |

## Deploy

On Vercel, import the repository with the Next.js preset; no settings to change. Set
`NEXT_PUBLIC_SITE_URL` to the domain the site is served from (default `https://portfoliai.online`).

## License

GNU Affero General Public License v3.0 only (AGPL-3.0-only): see [LICENSE](LICENSE) and
[NOTICE](NOTICE). Copyright 2026 Matteo Piacentini.
