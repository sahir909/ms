export default function AboutPage() {
  return (
    <main className="section-gap">
      <div className="container-shell grid gap-8 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-black md:text-5xl">About MS Solutions</h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300">We are a premium digital growth agency helping businesses turn search demand into measurable revenue. Our team combines technical SEO, paid media, and conversion design to build predictable growth engines.</p>
        </div>
        <div className="card-ui">
          <h2 className="text-2xl font-black">Our Process</h2>
          <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
            <li><span className="font-bold text-brand">Audit:</span> Data, market, and opportunity scan.</li>
            <li><span className="font-bold text-brand">Strategy:</span> Priority roadmap by impact and speed.</li>
            <li><span className="font-bold text-brand">Execution:</span> SEO, Ads, and CRO implementation.</li>
            <li><span className="font-bold text-brand">Scale:</span> Optimize what converts and expand aggressively.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
