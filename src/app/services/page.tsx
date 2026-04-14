import Link from "next/link";
import { services } from "@/lib/services";

export default function ServicesPage() {
  return (
    <main className="section-gap">
      <div className="container-shell">
        <h1 className="text-4xl font-black md:text-5xl">Services</h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-300">Premium marketing systems designed to produce predictable revenue growth.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.title} href={`/services/${s.slug}`} className="card-ui group">
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{s.short}</p>
              <p className="mt-4 text-xs font-semibold text-brand opacity-80 transition group-hover:opacity-100">View service page</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
