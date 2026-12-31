import { formatDate, type ChangelogEntry } from "@/lib/changelog";

/** An entry of the changelog: its day and tags beside it, as a ledger's line. */
export function ChangelogEntryCard({ entry }: { entry: ChangelogEntry }) {
  return (
    <article id={entry.slug} className="grid gap-3 border-t border-line py-10 md:grid-cols-[13rem_1fr] md:gap-10">
      <div>
        <time dateTime={entry.date} className="text-[15px] font-semibold text-gold-dark">{formatDate(entry.date)}</time>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {entry.tags.map((t) => (
            <span key={t} className="rounded-[3px] border border-line px-2 py-0.5 text-[13px] text-faint">{t}</span>
          ))}
        </div>
      </div>
      <div>
        <h2 className="mb-4 font-display text-[26px] font-bold leading-tight tracking-[-0.02em]">{entry.title}</h2>
        <div className="prose-entry max-w-2xl text-[16px] leading-relaxed text-ink-soft" dangerouslySetInnerHTML={{ __html: entry.html }} />
      </div>
    </article>
  );
}
