"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Sparkles, Star } from "lucide-react";
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { serviceSlugMap } from "@/lib/services";

const stats = [
  { label: "Clients Served", value: 180 },
  { label: "Traffic Growth %", value: 320 },
  { label: "Leads Generated", value: 12400 },
  { label: "Revenue Impact", value: 2800000 }
];

const services = ["SEO", "Local SEO", "Google Ads Management", "Website Design", "Conversion Optimization", "Technical SEO", "Content Strategy", "Full-Service Marketing"];

const chartData = [
  { month: "Jan", traffic: 18, leads: 9, rank: 24 },
  { month: "Feb", traffic: 24, leads: 13, rank: 17 },
  { month: "Mar", traffic: 35, leads: 19, rank: 12 },
  { month: "Apr", traffic: 48, leads: 27, rank: 8 },
  { month: "May", traffic: 62, leads: 36, rank: 5 }
];

function CountUp({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 900;
    const steps = 20;
    const inc = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += inc;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.round(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);
  return <>{count.toLocaleString()}</>;
}

export default function HomeContent() {
  const [traffic, setTraffic] = useState(1500);
  const [conversion, setConversion] = useState(4);
  const [leadValue, setLeadValue] = useState(700);
  const [tIndex, setTIndex] = useState(0);
  const testimonials = [
    { quote: "MS Solutions turned our paid ads into a predictable growth channel in 60 days.", name: "Ahsan Rahim", role: "Founder, Demolition Dubai", metric: "+241% qualified leads" },
    { quote: "Our demolition business now ranks top 3 for commercial-intent terms in Dubai.", name: "Waqar Saleem", role: "Marketing Lead, CoreCut Group", metric: "+320% local visibility" },
    { quote: "A premium team that actually cares about revenue, not vanity metrics.", name: "Maha Khan", role: "Director, BuildLine Services", metric: "3.4x ROAS in 90 days" }
  ];

  useEffect(() => {
    const timer = setInterval(() => setTIndex((prev) => (prev + 1) % testimonials.length), 4500);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const calc = useMemo(() => {
    const leads = Math.round(traffic * (conversion / 100));
    const revenue = leads * leadValue;
    return { leads, revenue, growth: Math.round(revenue * 0.35) };
  }, [traffic, conversion, leadValue]);

  return (
    <main>
      <section className="section-gap relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,95,36,0.2),transparent_45%)]" />
        <div className="pointer-events-none absolute right-10 top-20 -z-10 hidden h-56 w-56 rounded-full bg-brand/20 blur-3xl md:block" />
        <div className="container-shell grid items-center gap-8 lg:grid-cols-2">
          <div className="relative">
            <span className="rounded-full bg-brand/10 px-4 py-1 text-sm font-semibold text-brand">Premium Performance Agency</span>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-semibold text-brand">Live Campaigns</span>
              <span className="rounded-full border border-zinc-300/60 px-3 py-1 font-semibold dark:border-zinc-700">Google Partner Ready</span>
              <span className="rounded-full border border-zinc-300/60 px-3 py-1 font-semibold dark:border-zinc-700">Dubai Market Focused</span>
            </div>
            <h1 className="mt-5 bg-gradient-to-r from-zinc-900 to-zinc-600 bg-clip-text text-4xl font-black leading-tight text-transparent dark:from-zinc-50 dark:to-zinc-300 md:text-6xl">Scale With SEO, Google Ads, and Local SEO That Drives Revenue</h1>
            <p className="mt-5 text-zinc-600 dark:text-zinc-300">MS Solutions helps growth-focused businesses dominate local markets, increase lead volume, and maximize paid traffic ROI.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="btn-brand">Get Free Audit <ArrowRight size={16} /></a>
              <Link href="/case-studies" className="rounded-full border border-zinc-300 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-brand">View Case Studies</Link>
            </div>
            <div className="mt-6 grid max-w-lg grid-cols-2 gap-3">
              <div className="surface-glass rounded-xl border border-zinc-200/70 p-3 dark:border-zinc-800">
                <p className="text-xs text-zinc-500">Avg. Cost/Lead Reduction</p>
                <p className="text-lg font-black text-brand">-37%</p>
              </div>
              <div className="surface-glass rounded-xl border border-zinc-200/70 p-3 dark:border-zinc-800">
                <p className="text-xs text-zinc-500">Active Managed Accounts</p>
                <p className="text-lg font-black text-brand">52</p>
              </div>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card-ui relative overflow-hidden">
            <div className="absolute right-4 top-4 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">Live Intelligence</div>
            <p className="mb-4 text-sm text-zinc-500">Google ranking preview</p>
            <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-700">
              <p className="text-sm text-zinc-500">Keyword: <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">demolition dubai</span></p>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                <span className="rounded-full bg-brand/10 px-2 py-1 font-semibold text-brand">Visibility +18%</span>
                <span className="rounded-full bg-zinc-100 px-2 py-1 font-semibold dark:bg-zinc-800">CTR Lift +11%</span>
                <span className="rounded-full bg-zinc-100 px-2 py-1 font-semibold dark:bg-zinc-800">Lead Quality High</span>
              </div>
              {["Demolition Dubai", "Core Cutting Ras Al Khor", "Core Cutting Works Dubai"].map((item, idx) => (
                <motion.div key={item} className="mt-3 rounded-lg border border-zinc-200 p-3 transition hover:border-brand/40 hover:bg-brand/[0.03] dark:border-zinc-800" whileHover={{ x: 6 }}>
                  <p className="text-xs text-zinc-500">{idx + 1}. Google Result</p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{item}</p>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold dark:bg-zinc-800">{idx === 0 ? "Top Performer" : "Stable"}</span>
                  </div>
                </motion.div>
              ))}
              <div className="mt-4 rounded-lg border border-dashed border-brand/40 p-3 text-xs text-zinc-500">
                <p className="flex items-center gap-2 font-semibold text-brand"><Sparkles size={13} /> Ranking improved 2 positions this week</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-gap bg-zinc-50 dark:bg-zinc-900/40">
        <div className="container-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <motion.div key={s.label} className="card-ui group text-center" whileHover={{ y: -4 }}>
              <p className="text-3xl font-black text-brand"><CountUp value={s.value} />+</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">{s.label}</p>
              <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-brand/20 transition group-hover:w-24 group-hover:bg-brand/40" />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <div className="container-shell">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-zinc-500">Trusted by growing brands</p>
          <div className="mt-4 brand-divider" />
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs">
            {["Local Leaders", "Service Brands", "Contractors", "B2B Teams", "SME Growth Teams"].map((b) => (
              <span key={b} className="rounded-full border border-zinc-300/80 px-3 py-1 dark:border-zinc-700">{b}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-shell">
          <h2 className="text-3xl font-black">Services That Compound Growth</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <motion.div key={service} className="card-ui group relative overflow-hidden" whileHover={{ y: -6 }}>
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand/20 via-brand to-brand/20 opacity-70" />
                <p className="text-lg font-bold">{service}</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Conversion-focused execution built for long-term scale.</p>
                <Link href={`/services/${serviceSlugMap[service]}`} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand opacity-90 transition group-hover:opacity-100">Explore service <ArrowRight size={13} /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap bg-zinc-50 dark:bg-zinc-900/40">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <div className="card-ui">
            <h3 className="text-2xl font-black">ROI Calculator</h3>
            <div className="mt-5 grid gap-3">
              <label className="text-sm">Traffic<input type="number" min={0} value={traffic} onChange={(e) => setTraffic(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-zinc-700" /></label>
              <label className="text-sm">Conversion Rate %<input type="number" min={0} value={conversion} onChange={(e) => setConversion(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-zinc-700" /></label>
              <label className="text-sm">Lead Value<input type="number" min={0} value={leadValue} onChange={(e) => setLeadValue(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-zinc-700" /></label>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-brand/10 p-3"><p className="text-xs">Leads</p><p className="font-bold text-brand"><CountUp value={calc.leads} /></p></div>
              <div className="rounded-lg bg-brand/10 p-3"><p className="text-xs">Revenue</p><p className="font-bold text-brand">$<CountUp value={calc.revenue} /></p></div>
              <div className="rounded-lg bg-brand/10 p-3"><p className="text-xs">Opportunity</p><p className="font-bold text-brand">$<CountUp value={calc.growth} /></p></div>
            </div>
            <div className="mt-4 rounded-lg border border-brand/30 bg-brand/5 p-3 text-sm">
              <p className="font-semibold text-brand">Estimated Monthly Opportunity</p>
              <p className="mt-1 text-zinc-600 dark:text-zinc-300">Unlock up to <span className="font-bold text-brand">${Math.round(calc.revenue * 1.22).toLocaleString()}</span> with conversion and ranking upgrades.</p>
            </div>
          </div>
          <div className="card-ui h-[360px]">
            <h3 className="mb-4 text-2xl font-black">Performance Visuals</h3>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="traffic" stroke="#FF5F24" strokeWidth={3} />
                <Line type="monotone" dataKey="leads" stroke="#27272a" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-brand/10 px-2 py-1 font-semibold text-brand">Traffic Trend Up</span>
              <span className="rounded-full bg-zinc-100 px-2 py-1 font-semibold dark:bg-zinc-800">Lead Velocity Improving</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-shell grid gap-4 lg:grid-cols-4">
          {["Audit", "Strategy", "Execution", "Scale"].map((step, idx) => (
            <div key={step} className="card-ui group relative">
              <p className="text-sm font-semibold text-brand">Step {idx + 1}</p>
              <p className="mt-2 text-xl font-black">{step}</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{["Data baseline and opportunity mapping.", "Revenue-first priorities and channels.", "Fast implementation with weekly reporting.", "Scale winning campaigns and rankings."][idx]}</p>
              <div className="mt-4 h-1 w-12 rounded-full bg-brand/20 transition group-hover:w-20 group-hover:bg-brand/40" />
            </div>
          ))}
        </div>
      </section>

      <section className="section-gap bg-zinc-50 dark:bg-zinc-900/40">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <div className="card-ui">
            <h3 className="text-2xl font-black">Case Study Snapshot</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Before: 1,800 monthly visits | 22 leads</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">After: 8,400 monthly visits | 141 leads</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-brand/10 px-2 py-1 font-semibold text-brand">+366% Traffic</span>
              <span className="rounded-full bg-brand/10 px-2 py-1 font-semibold text-brand">+541% Lead Growth</span>
              <span className="rounded-full bg-zinc-100 px-2 py-1 font-semibold dark:bg-zinc-800">Top 3 Rankings</span>
            </div>
            <div className="mt-5 h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="leads" fill="#FF5F24" radius={8} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card-ui">
            <h3 className="text-2xl font-black">Client Testimonials</h3>
            <div className="mt-3 flex items-center gap-1 text-brand">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="#FF5F24" />)}
              <span className="ml-2 text-xs font-semibold">4.9/5 Client Satisfaction</span>
            </div>
            <p className="mt-4 text-zinc-700 dark:text-zinc-200">{testimonials[tIndex].quote}</p>
            <p className="mt-3 text-sm font-semibold">{testimonials[tIndex].name}</p>
            <p className="text-xs text-zinc-500">{testimonials[tIndex].role}</p>
            <p className="mt-2 inline-flex rounded-full bg-brand/10 px-2 py-1 text-xs font-semibold text-brand">{testimonials[tIndex].metric}</p>
            <div className="mt-6 flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setTIndex(i)} className={`h-2 rounded-full transition-all ${i === tIndex ? "w-10 bg-brand" : "w-6 bg-zinc-300 dark:bg-zinc-700"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-shell">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="card-ui">
              <p className="text-sm font-semibold text-brand">Campaign Health</p>
              <h3 className="mt-2 text-2xl font-black">Growth In Progress</h3>
              <div className="mt-4 space-y-3">
                {[
                  { name: "Organic Visibility", score: 86 },
                  { name: "Paid Efficiency", score: 79 },
                  { name: "Lead Quality", score: 91 }
                ].map((item) => (
                  <div key={item.name}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span>{item.name}</span>
                      <span className="font-semibold text-brand">{item.score}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-zinc-200 dark:bg-zinc-800">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${item.score}%` }} viewport={{ once: true }} className="h-2 rounded-full bg-brand" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card-ui">
              <p className="text-sm font-semibold text-brand">Quick FAQs</p>
              <h3 className="mt-2 text-2xl font-black">What Growth Teams Ask Most</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"><p className="font-semibold">How fast can we see lead improvements?</p><p className="mt-1 text-zinc-600 dark:text-zinc-300">Most accounts see early conversion improvements in 3-5 weeks.</p></div>
                <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"><p className="font-semibold">Do you handle both SEO and Google Ads?</p><p className="mt-1 text-zinc-600 dark:text-zinc-300">Yes, integrated channel execution is our core growth model.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-shell">
          <div className="card-ui glow-brand">
            <h3 className="text-3xl font-black">Ready to Dominate Your Local Market?</h3>
            <p className="mt-3 text-zinc-600 dark:text-zinc-300">Get a free strategy audit and identify your fastest path to higher rankings and lower acquisition cost.</p>
            <Link href="/contact" className="btn-brand mt-5">Book Strategy Call <BadgeCheck size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
