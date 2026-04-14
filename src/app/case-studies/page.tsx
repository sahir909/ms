const cases = [
  { niche: "Demolition Services", before: "1.8k traffic, 22 leads", after: "8.4k traffic, 141 leads", rank: "#2 for demolition dubai" },
  { niche: "Local Contractor", before: "Low map-pack visibility", after: "Top 3 local map rankings", rank: "+260% calls" },
  { niche: "B2B Service", before: "Unprofitable ads", after: "3.4x ROAS", rank: "-37% cost per lead" }
];

export default function CaseStudiesPage() {
  return (
    <main className="section-gap">
      <div className="container-shell">
        <h1 className="text-4xl font-black md:text-5xl">Case Studies</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">Real growth stories with before/after outcomes.</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {cases.map((c) => (
            <article key={c.niche} className="card-ui">
              <p className="text-sm font-semibold text-brand">{c.niche}</p>
              <p className="mt-3 text-sm"><span className="font-bold">Before:</span> {c.before}</p>
              <p className="text-sm"><span className="font-bold">After:</span> {c.after}</p>
              <p className="mt-3 rounded-md bg-brand/10 px-3 py-2 text-sm font-semibold text-brand">{c.rank}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
