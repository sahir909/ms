import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import { services } from "@/lib/services";

type ServicePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) notFound();

  const otherServices = services.filter((item) => item.slug !== service.slug).slice(0, 4);

  return (
    <main>
      <section className="section-gap relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,95,36,0.2),transparent_45%)]" />
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-brand/10 px-4 py-1 text-sm font-semibold text-brand">{service.title}</span>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">{service.hero}</h1>
            <p className="mt-4 text-zinc-600 dark:text-zinc-300">{service.overview}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-brand">Get Free Audit</Link>
              <Link href="/services" className="rounded-full border border-zinc-300 px-6 py-3 font-semibold transition hover:border-brand">View All Services</Link>
            </div>
          </div>
          <div className="card-ui">
            <p className="text-sm font-semibold text-brand">Key Outcomes</p>
            <div className="mt-4 space-y-3">
              {service.outcomes.map((outcome) => (
                <p key={outcome} className="flex items-start gap-2 text-sm"><BadgeCheck size={16} className="mt-0.5 text-brand" /> {outcome}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap bg-zinc-50 dark:bg-zinc-900/40">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <div className="card-ui">
            <h2 className="text-2xl font-black">What&apos;s Included</h2>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
              {service.includes.map((item) => (
                <li key={item} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">{item}</li>
              ))}
            </ul>
          </div>
          <div className="card-ui">
            <h2 className="text-2xl font-black">Process</h2>
            <div className="mt-4 space-y-3">
              {service.process.map((step, idx) => (
                <div key={step} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                  <p className="text-xs font-semibold text-brand">Step {idx + 1}</p>
                  <p className="mt-1 text-sm">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <div className="card-ui">
            <h2 className="text-2xl font-black">Why Choose MS Solutions</h2>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">We align strategy, execution, and conversion science so every channel contributes to measurable revenue outcomes.</p>
            <p className="mt-4 rounded-lg border border-brand/30 bg-brand/10 p-3 text-sm font-semibold text-brand">{service.proof}</p>
          </div>
          <div className="card-ui">
            <h2 className="text-2xl font-black">FAQs</h2>
            <div className="mt-4 space-y-3">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                  <p className="font-semibold">{faq.q}</p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap bg-zinc-50 dark:bg-zinc-900/40">
        <div className="container-shell">
          <h2 className="text-2xl font-black">Explore More Services</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="card-ui group">
                <p className="text-lg font-bold">{item.title}</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{item.short}</p>
                <p className="mt-3 text-xs font-semibold text-brand opacity-80 transition group-hover:opacity-100">View details</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 card-ui glow-brand">
            <h3 className="text-2xl font-black">Ready to grow with {service.title}?</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300">Book a free audit and get a tailored roadmap built around your growth targets.</p>
            <Link href="/contact" className="btn-brand mt-5">Start Your Free Audit</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
