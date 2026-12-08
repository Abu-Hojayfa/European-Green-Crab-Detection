/* Shared datasheet primitives — section heads, captioned data tables,
   labelled fact lists and sidenotes. Archivo for structure and labels;
   IBM Plex Mono only where a value is machine data. */

/** Numbered section heading with a 2px ink rule, per the datasheet system. */
export function SectionHead({ no, title, note }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t-2 border-ink pt-3">
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{no}</span>
      <h2 className="text-[21px] font-extrabold uppercase leading-tight tracking-[0.02em] text-ink">{title}</h2>
      {note && (
        <span className="ml-auto text-[11px] font-medium uppercase tracking-[0.12em] text-faint">{note}</span>
      )}
    </div>
  );
}

/**
 * Data table with a numbered caption above and optional footnotes below.
 * - `numeric`: indexes of columns rendered right-aligned, mono, tabular.
 * - `mono`: indexes of columns rendered in mono (config values, file names).
 * - `highlightRow`: row index given a flat accent tint.
 */
export function DataTable({ caption, footnotes = [], head, rows, numeric = [], mono = [], highlightRow = -1 }) {
  const align = (j) => (numeric.includes(j) ? "text-right" : "text-left");
  return (
    <figure className="min-w-0">
      {caption && (
        <figcaption className="pb-2 text-[13px] font-semibold text-ink">
          {caption}
        </figcaption>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse border-y-2 border-ink text-left text-sm">
          <thead>
            <tr className="border-b border-ink">
              {head.map((h, j) => (
                <th
                  key={j}
                  className={`px-3 py-2.5 pl-0 pr-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-faint last:pr-0 ${align(j)}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={`border-b border-rule last:border-0 ${i === highlightRow ? "bg-accent/10" : ""}`}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-3 py-2.5 pl-0 pr-3 last:pr-0 ${align(j)} ${
                      numeric.includes(j) || mono.includes(j)
                        ? "font-mono text-[13.5px] tabular-nums text-ink"
                        : j === 0
                          ? "font-medium text-ink"
                          : "text-inksoft"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnotes.map((fn, i) => (
        <p key={i} className="mt-2 text-[12.5px] leading-relaxed text-faint">{fn}</p>
      ))}
    </figure>
  );
}

/** Labelled fact list — run-in bold label, colon, value; one fact per ruled row. */
export function FactList({ facts }) {
  return (
    <dl>
      {facts.map(({ label, value, monoValue = false }, i) => (
        <div key={i} className="grid gap-0.5 border-b border-rule py-2.5 last:border-0 sm:grid-cols-[150px_1fr] sm:gap-4">
          <dt className="text-[13px] font-semibold text-ink">{label}:</dt>
          <dd className={`text-[14.5px] leading-relaxed text-inksoft ${monoValue ? "font-mono text-[13.5px]" : ""}`}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Margin sidenote — a caveat placed beside the step it qualifies. */
export function SideNote({ title = "Note", children }) {
  return (
    <aside className="border-l-2 border-accent bg-hover/60 px-4 py-3 lg:border-l lg:border-t-0">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{title}</p>
      <div className="mt-1.5 text-[13px] leading-relaxed text-inksoft">{children}</div>
    </aside>
  );
}
