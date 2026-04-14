export default function ContactPage() {
  return (
    <main className="section-gap">
      <div className="container-shell grid gap-8 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-black md:text-5xl">Contact MS Solutions</h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300">Tell us your growth goals and we will share a practical roadmap to scale your leads and revenue.</p>
        </div>
        <form className="card-ui grid gap-3">
          <input placeholder="Name" className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700" />
          <input placeholder="Email" className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700" />
          <input placeholder="Phone" className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700" />
          <input placeholder="Website" className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700" />
          <textarea placeholder="What do you want to achieve?" className="min-h-28 rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700" />
          <button className="rounded-lg bg-brand px-4 py-3 font-semibold text-white">Get My Growth Plan</button>
        </form>
      </div>
    </main>
  );
}
