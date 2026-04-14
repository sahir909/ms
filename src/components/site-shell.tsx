"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Facebook, Instagram, Linkedin, Mail, MapPin, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { ThemeProvider, useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <motion.button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      whileTap={{ scale: 0.95 }}
      className="rounded-full border border-zinc-300 p-2 text-zinc-700 transition hover:border-brand hover:text-brand dark:border-zinc-700 dark:text-zinc-200"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </motion.button>
  );
}

function AuditModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    const dismissed = localStorage.getItem("ms_audit_dismissed");
    if (dismissed) return;
    const t = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    localStorage.setItem("ms_audit_dismissed", "1");
    setSubmitted(false);
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:opacity-95"
      >
        Get Free Audit
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ y: 20, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 20, opacity: 0, scale: 0.98 }} className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Free Growth Audit</h3>
                  <p className="text-xs text-zinc-500">Get a custom opportunity map in 24 hours.</p>
                </div>
                <button onClick={close} aria-label="Close"><X size={18} /></button>
              </div>
              {submitted ? (
                <div className="rounded-xl border border-brand/30 bg-brand/10 p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-brand"><CheckCircle2 size={16} /> Audit request submitted</p>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Our strategist will contact you with next steps and estimated growth opportunity.</p>
                </div>
              ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid gap-3 md:grid-cols-2"
              >
                {["Name", "Email", "Phone", "Website", "Business Type"].map((f) => (
                  <input key={f} required placeholder={f} className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-zinc-700" />
                ))}
                <textarea placeholder="Message" className="min-h-24 rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 md:col-span-2 dark:border-zinc-700" />
                <button className="rounded-lg bg-brand px-4 py-3 font-semibold text-white md:col-span-2">Get My Free Audit</button>
              </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b border-zinc-200/70 bg-white/85 backdrop-blur-xl transition-all dark:border-zinc-800 dark:bg-zinc-950/85 ${scrolled ? "shadow-lg shadow-black/5" : ""}`}>
      <div className="container-shell relative flex h-20 items-center justify-between">
        <div className="absolute bottom-0 left-0 h-[2px] bg-brand transition-all duration-150" style={{ width: `${progress}%` }} />
        <Link href="/" className="text-xl font-extrabold tracking-tight">MS <span className="text-brand">Solutions</span></Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={`relative text-sm font-medium transition hover:text-brand ${pathname === link.href ? "text-brand" : ""}`}>
              {link.label}
              {pathname === link.href && <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-brand" />}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <AuditModal />
        </div>
        <button onClick={() => setOpen((p) => !p)} className="md:hidden"><Menu /></button>
      </div>
      <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="container-shell space-y-3 pb-4 md:hidden">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="block text-sm">{link.label}</Link>
          ))}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <AuditModal />
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const serviceLinks = [
    { label: "SEO", href: "/services/seo" },
    { label: "Local SEO", href: "/services/local-seo" },
    { label: "Google Ads Management", href: "/services/google-ads-management" },
    { label: "Website Design", href: "/services/website-design" },
    { label: "Conversion Optimization", href: "/services/conversion-optimization" },
    { label: "Technical SEO", href: "/services/technical-seo" },
    { label: "Content Strategy", href: "/services/content-strategy" },
    { label: "Full-Service Marketing", href: "/services/full-service-marketing" }
  ];

  return (
    <footer className="mt-14 border-t border-zinc-200/70 bg-zinc-50/70 py-0 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="container-shell">
        <div className="grid gap-4 py-10 lg:grid-cols-3">
          <div className="card-ui glow-brand lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Ready to Grow?</p>
            <h3 className="mt-2 text-2xl font-black md:text-3xl">Get a free audit and unlock your fastest growth opportunities.</h3>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">MS Solutions builds revenue-focused SEO, Google Ads, and local growth systems for ambitious brands.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-brand">Get Free Audit</Link>
              <Link href="/case-studies" className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold transition hover:border-brand dark:border-zinc-700">View Case Studies</Link>
            </div>
          </div>
          <div className="card-ui">
            <p className="text-sm font-semibold text-brand">Trust Signals</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-semibold text-brand">4.9 Client Rating</span>
              <span className="rounded-full border border-zinc-300 px-3 py-1 font-semibold dark:border-zinc-700">ROI Focused</span>
              <span className="rounded-full border border-zinc-300 px-3 py-1 font-semibold dark:border-zinc-700">Conversion First</span>
            </div>
          </div>
        </div>

        <div className="grid gap-10 border-t border-zinc-200/80 py-12 md:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800">
          <div>
            <Link href="/" className="text-2xl font-black tracking-tight">MS <span className="text-brand">Solutions</span></Link>
            <p className="mt-3 max-w-xs text-sm text-zinc-600 dark:text-zinc-300">Premium digital marketing agency helping brands scale leads and revenue with SEO, Google Ads, Local SEO, and conversion systems.</p>
            <div className="mt-4 flex gap-2">
              {[Facebook, Linkedin, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="rounded-full border border-zinc-300 p-2 text-zinc-600 transition hover:border-brand hover:text-brand dark:border-zinc-700 dark:text-zinc-300" aria-label="Social link">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold">Quick Links</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Blog", href: "/blog" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" }
              ].map((link) => (
                <li key={link.href}><Link href={link.href} className="text-zinc-600 transition hover:text-brand dark:text-zinc-300">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold">Services</p>
            <ul className="mt-4 space-y-2 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="text-zinc-600 transition hover:text-brand dark:text-zinc-300">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
              <li className="flex items-center gap-2"><Mail size={14} className="text-brand" /> hello@mssolutions.com</li>
              <li className="flex items-center gap-2"><Phone size={14} className="text-brand" /> +923407274597</li>
              <li className="flex items-center gap-2"><MapPin size={14} className="text-brand" /> Dubai, UAE</li>
            </ul>
            <Link href="/contact" className="mt-5 inline-flex rounded-full border border-brand/40 bg-brand/10 px-4 py-2 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white">Book Free Growth Call</Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-zinc-200/80 py-6 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between dark:border-zinc-800">
          <p>© {new Date().getFullYear()} MS Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="transition hover:text-brand">Privacy Policy</Link>
            <Link href="#" className="transition hover:text-brand">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider attribute="class" defaultTheme="system" enableSystem>{children}</ThemeProvider>;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <div className="fixed bottom-4 left-0 right-0 z-30 px-4 md:hidden">
        <Link href="/contact" className="btn-brand glow-brand flex w-full items-center justify-center">
          Get Free Strategy Call <ArrowRight size={16} />
        </Link>
      </div>
      <Footer />
    </>
  );
}
