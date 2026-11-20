import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// The changelog: one Markdown file per entry in content/changelog/, read at build time.
//
//   ---
//   title: Taxes on holdings
//   date: 2026-11-19
//   tags: Taxes, Web
//   ---
//   What changed, in Markdown.
//
// The file's name is its slug (its anchor on /changelog). Entries are shown newest first.

export interface ChangelogEntry {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  html: string;
}

const DIR = path.join(process.cwd(), "content", "changelog");

function parse(file: string): ChangelogEntry {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: no front matter (--- title, date ---)`);

  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  if (!meta.title) throw new Error(`${file}: no title`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? "")) throw new Error(`${file}: date must be YYYY-MM-DD`);

  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    date: meta.date,
    tags: meta.tags ? meta.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    html: marked.parse(match[2].trim(), { async: false }),
  };
}

export function getChangelog(): ChangelogEntry[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : b.date.localeCompare(a.date)));
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
