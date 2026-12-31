import { formatDate, type ChangelogEntry } from "@/lib/changelog";

export function ChangelogEntryCard({ entry }: { entry: ChangelogEntry }) {
  return (
    <article id={entry.slug} className="rounded-[28px] bg-white p-7 ring-1 ring-line md:p-10">
      <div className="flex flex-wrap items-center gap-2 text-[14px] text-faint">
        <time dateTime={entry.date} className="mr-1">{formatDate(entry.date)}</time>
        {entry.tags.map((t) => (
          <span key={t} className="rounded-full bg-sand px-3 py-1 text-[13px] font-medium text-ink-soft">{t}</span>
        ))}
      </div>
      <h2 className="mb-4 mt-4 font-display text-[26px] font-bold leading-tight tracking-[-0.02em]">{entry.title}</h2>
      <div className="prose-entry text-[16px] leading-relaxed text-ink-soft" dangerouslySetInnerHTML={{ __html: entry.html }} />
    </article>
  );
}
