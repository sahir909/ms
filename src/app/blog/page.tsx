const posts = [
  { title: "How Local SEO Wins High-Intent Leads in Dubai", excerpt: "Framework for dominating map-pack and organic results." },
  { title: "Google Ads Structure for Service Businesses", excerpt: "Reduce waste and improve conversion quality." },
  { title: "SEO + PPC Integration Playbook", excerpt: "Use paid and organic together for compounding ROI." }
];

export default function BlogPage() {
  return (
    <main className="section-gap">
      <div className="container-shell">
        <h1 className="text-4xl font-black md:text-5xl">Blog</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">Actionable growth strategy for founders and marketing teams.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title} className="card-ui">
              <h2 className="text-xl font-bold">{p.title}</h2>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">{p.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
