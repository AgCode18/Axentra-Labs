"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

/* ============================================================
   DATA
============================================================ */

const services = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <path d="M4 5h16v12H4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M7 9h5M7 12h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        ),
        title: "Conversion Websites",
        description:
            "Marketing sites engineered to turn visitors into booked calls and paying customers.",
        outcome: "Avg. +52% lead capture",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
            </svg> 
        ), 
        title: "Web Applications",
        description:
            "Fast, scalable dashboards, portals, and internal tools your team will actually use.",
        outcome: "Ship in 4–8 weeks",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <path d="M3 6h18l-2 13H5L3 6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M8 6a4 4 0 0 1 8 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        ),
        title: "E-commerce Stores",
        description:
            "Premium storefronts with smooth checkout flows and architecture built to scale.",
        outcome: "Built on Stripe + Shopify",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <path d="M21 12a9 9 0 1 1-3.5-7.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M21 3v6h-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: "Website Revamps",
        description:
            "Turn a slow, outdated site into a modern conversion machine in 3–4 weeks.",
        outcome: "Avg. +1.8× conversion",
    },
];

const process = [
    {
        number: "01",
        title: "Strategy Call",
        description:
            "A free 30-min session. We map your goals, audience, and the exact pages you need to hit them.",
        duration: "Day 1",
        detail: "Google Meet · 30 min · No sales pitch",
    },
    { 
        number: "02",
        title: "Design Preview",
        description:
            "You see a premium interface built around your business — before we write a single line of code.",
        duration: "Week 1",
        detail: "Figma link · Unlimited feedback round",
    },
    {
        number: "03",
        title: "Build Sprint",
        description:
            "Next.js + TypeScript + Tailwind. Clean architecture, production-ready, SEO-optimized.",
        duration: "Week 2–3",
        detail: "Weekly demo · Slack channel access",
    },
    {
        number: "04",
        title: "Launch & Scale",
        description:
            "QA, analytics, deployment, performance tuning — plus 30 days of post-launch support.",
        duration: "Week 4",
        detail: "Deployed to your domain · Handover call",
    },
];

const reasons = [
    {
        title: "Business-first, not pixel-first",
        description:
            "Every section has a job: explain value, remove friction, build trust, or drive action.",
        icon: "🎯",
    },
    {
        title: "Engineering you can build on",
        description:
            "Modern stack means speed, maintainability, SEO foundations, and room to scale.",
        icon: "⚙️",
    }, 
    {
        title: "Direct line to the builders",
        description:
            "No account managers. No handoffs. You talk to the people writing your code.",
        icon: "💬",
    },
    {
        title: "Fixed scope, fixed price",
        description:
            "You know exactly what you're getting and what it costs — before we start.",
        icon: "📐",
    },
];

const testimonials = [
    {
        quote:
            "Axentra rebuilt our marketing site in 3 weeks. Demo bookings went up 68% in the first month.",
        name: "Rohan M.",
        role: "Founder",
        company: "SaaS · Seed stage",
        metric: "+68% demos",
    },
    {
        quote:
            "Finally a team that understands business, not just design. The site pays for itself monthly.",
        name: "Priya S.",
        role: "CEO",
        company: "D2C · ₹10Cr+ GMV",
        metric: "2.4× conversion",
    },
    {
        quote:
            "Clear communication, on-time delivery, and code our internal team could actually maintain.",
        name: "Arjun K.",
        role: "CTO",
        company: "Fintech · Series A",
        metric: "Shipped in 4 wks",
    },
];

const stats = [
    { value: 40, suffix: "+", label: "Projects shipped", sub: "since 2022" },
    { value: 98, suffix: "%", label: "Client retention", sub: "return for phase 2" },
    { value: 4, suffix: " wks", label: "Avg. delivery", sub: "concept to live" },
    { value: 3, suffix: "", label: "Slots left this Q", sub: "as of this week" },
];

const whatYouGet = [
    "A 20-min audit video of your current site",
    "A written scope + timeline + fixed price",
    "A Figma preview of the first screen",
];

/* ============================================================
   ICONS
============================================================ */

function Arrow({ className = "" }: { className?: string }) {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <path
                d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Check({ light = false }: { light?: boolean }) {
    return (
        <span
            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${light
                    ? "bg-white text-[#0A0E27]"
                    : "bg-gradient-to-br from-[#3B5BFF] to-[#7C3AED] text-white"
                }`}
        >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                    d="m2.3 6.1 2.2 2.2 5.2-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </span>
    );
}

function Logo({ size = 36 }: { size?: number }) {
    return (
        <span
            className="relative grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-[#EAECF2]"
            style={{ width: size, height: size }}
        >
            <svg viewBox="0 0 40 40" style={{ width: size, height: size }} aria-hidden="true">
                <defs>
                    <linearGradient id="lgLogo" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#3B5BFF" />
                        <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                </defs>
                <path
                    d="M6 30 L16 12"
                    stroke="url(#lgLogo)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M20 8 L34 34"
                    stroke="#0A0E27"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                />
                <path d="M22 26 L27 26 L24.5 22 Z" fill="#0A0E27" />
            </svg>
        </span>
    );
}

/* ============================================================
   ANIMATED COUNTER
============================================================ */

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
    const [n, setN] = useState(0);

    useEffect(() => {
        let raf: number;
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(to * eased));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [to]);

    return (
        <>
            {n}
            {suffix}
        </>
    );
}

/* ============================================================
   PAGE
============================================================ */

export default function WebDevelopmentPage() {
    const [mobileNav, setMobileNav] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <main className="min-h-screen overflow-x-hidden bg-white text-[#0A0E27] antialiased selection:bg-[#3B5BFF] selection:text-white">
            {/* Background accents */}
            <div className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute left-1/2 top-[-24rem] h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-[#3B5BFF]/[0.07] blur-[120px]" />
                <div className="absolute right-[-16rem] top-[60rem] h-[28rem] w-[28rem] rounded-full bg-[#7C3AED]/[0.06] blur-[120px]" />
            </div>

            {/* =========================================================
          HEADER
      ========================================================= */}
            <header className="sticky top-0 z-50 border-b border-[#EAECF2]/70 bg-white/75 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
                    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
                        <Logo size={34} />
                        <span className="text-[15px] text-[#0A0E27]">Axentra Labs</span>
                    </Link>

                    <nav className="hidden items-center gap-1 md:flex">
                        {[
                            ["Services", "#services"],
                            ["Process", "#process"],
                            ["Work", "#work"],
                            ["Why us", "#about"],
                            ["FAQ", "#faq"],
                        ].map(([label, href]) => (
                            <a
                                key={label}
                                href={href}
                                className="rounded-full px-3.5 py-2 text-sm text-[#475069] transition hover:bg-[#FAFAFC] hover:text-[#0A0E27]"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link
                            href="#contact"
                            className="group hidden items-center gap-2 rounded-full bg-[#0A0E27] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#0A0E27]/20 transition hover:-translate-y-0.5 hover:bg-[#151A3D] sm:inline-flex"
                        >
                            Book Free Call
                            <Arrow className="transition group-hover:translate-x-0.5" />
                        </Link>
                        <button
                            aria-label="Toggle menu"
                            aria-expanded={mobileNav}
                            onClick={() => setMobileNav(!mobileNav)}
                            className="grid h-10 w-10 place-items-center rounded-lg border border-[#EAECF2] bg-white text-[#0A0E27] md:hidden"
                        >
                            <span className="text-lg">{mobileNav ? "✕" : "☰"}</span>
                        </button>
                    </div>
                </div>

                {mobileNav && (
                    <div className="border-t border-[#EAECF2] bg-white px-5 py-4 md:hidden">
                        <div className="flex flex-col gap-1 text-sm text-[#475069]">
                            {[
                                ["Services", "#services"],
                                ["Process", "#process"],
                                ["Work", "#work"],
                                ["Why us", "#about"],
                                ["FAQ", "#faq"],
                            ].map(([label, href]) => (
                                <a
                                    key={label}
                                    href={href}
                                    onClick={() => setMobileNav(false)}
                                    className="rounded-lg px-3 py-2.5 transition hover:bg-[#FAFAFC]"
                                >
                                    {label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setMobileNav(false)}
                                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A0E27] px-5 py-3 text-sm font-semibold text-white"
                            >
                                Book Free Call
                                <Arrow />
                            </a>
                        </div>
                    </div>
                )}
            </header>

            {/* =========================================================
          HERO
      ========================================================= */}
            <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pt-24">
                <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
                    {/* Left */}
                    <div>
                        <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#EAECF2] bg-white px-3.5 py-2 text-xs font-medium text-[#475069] shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            <span className="text-[#0A0E27]">3 project slots</span>
                            <span className="text-[#8B92A8]">·</span>
                            <span>left this quarter</span>
                        </div>

                        <h1 className="text-balance text-[2.75rem] font-semibold leading-[1.03] tracking-[-0.045em] text-[#0A0E27] sm:text-6xl lg:text-[4.5rem]">
                            Websites that look premium.
                            <span className="block bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] bg-clip-text text-transparent">
                                And convert like salespeople.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-lg leading-8 text-[#475069]">
                            We design and build high-performance websites and web apps for ambitious
                            founders — engineered to earn trust, rank on Google, and turn visitors into
                            booked calls.
                        </p>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <a
                                href="#contact"
                                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-[#3B5BFF]/25 transition hover:-translate-y-0.5 hover:shadow-[#7C3AED]/40"
                            >
                                Book a Free Strategy Call
                                <Arrow className="transition group-hover:translate-x-0.5" />
                            </a>
                            <a
                                href="#work"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EAECF2] bg-white px-7 py-4 text-sm font-medium text-[#0A0E27] shadow-sm transition hover:border-[#0A0E27]/15 hover:bg-[#FAFAFC]"
                            >
                                See Client Results
                            </a>
                        </div>

                        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#475069]">
                            {[
                                "Delivered in 3–4 weeks",
                                "Fixed scope & price",
                                "30-day post-launch support",
                            ].map((t) => (
                                <span key={t} className="flex items-center gap-2">
                                    <Check /> {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right: live "results" mockup */}
                    <div className="relative">
                        <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[#3B5BFF]/20 via-transparent to-[#7C3AED]/20 blur-3xl" />

                        <div className="overflow-hidden rounded-3xl border border-[#EAECF2] bg-white shadow-[0_30px_80px_-30px_rgba(10,14,39,0.28)]">
                            {/* Window chrome */}
                            <div className="flex h-10 items-center gap-2 border-b border-[#EAECF2] bg-[#FAFAFC] px-4">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                                <div className="mx-auto flex h-5 items-center gap-1.5 rounded-md border border-[#EAECF2] bg-white px-2.5 text-[10px] text-[#8B92A8]">
                                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                        <rect x="1.5" y="3" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="0.8" />
                                        <path d="M2.5 3V2a1.5 1.5 0 0 1 3 0v1" stroke="currentColor" strokeWidth="0.8" />
                                    </svg>
                                    axentra.dev/results
                                </div>
                            </div>

                            <div className="p-6">
                                {/* Header row */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="h-6 w-6 rounded-md bg-gradient-to-br from-[#3B5BFF] to-[#7C3AED]" />
                                        <span className="text-xs font-semibold">Client Dashboard</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                        Live
                                    </span>
                                </div>

                                {/* Big number */}
                                <div className="mt-5 rounded-2xl border border-[#EAECF2] bg-[#FAFAFC] p-5">
                                    <div className="text-[10px] font-medium uppercase tracking-widest text-[#8B92A8]">
                                        Conversion rate · last 30 days
                                    </div>
                                    <div className="mt-2 flex items-end gap-2">
                                        <span className="text-4xl font-semibold tracking-tight text-[#0A0E27]">
                                            <Counter to={4} />
                                            <span className="text-2xl">.2%</span>
                                        </span>
                                        <span className="mb-1 inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                                            ↑ 68%
                                        </span>
                                    </div>
                                    {/* Mini bar chart */}
                                    <div className="mt-4 flex h-12 items-end gap-1">
                                        {[30, 42, 38, 55, 48, 62, 58, 72, 68, 82, 76, 92].map((h, i) => (
                                            <div
                                                key={i}
                                                className="flex-1 rounded-t bg-gradient-to-t from-[#3B5BFF]/30 to-[#7C3AED]"
                                                style={{ height: `${h}%` }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Small stats */}
                                <div className="mt-4 grid grid-cols-3 gap-2">
                                    {[
                                        ["Speed", "98/100"],
                                        ["SEO", "A+"],
                                        ["LCP", "0.9s"],
                                    ].map(([k, v]) => (
                                        <div
                                            key={k}
                                            className="rounded-xl border border-[#EAECF2] bg-white p-3 text-center"
                                        >
                                            <div className="text-[10px] font-medium text-[#8B92A8]">{k}</div>
                                            <div className="mt-0.5 text-sm font-semibold text-[#0A0E27]">{v}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ---- STATS BAR ---- */}
                <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#EAECF2] bg-[#EAECF2] sm:grid-cols-4">
                    {stats.map((s) => (
                        <div key={s.label} className="bg-white p-6 sm:p-7">
                            <div className="bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] bg-clip-text text-3xl font-semibold text-transparent sm:text-4xl">
                                <Counter to={s.value} suffix={s.suffix} />
                            </div>
                            <div className="mt-1.5 text-sm font-medium text-[#0A0E27]">{s.label}</div>
                            <div className="mt-0.5 text-xs text-[#8B92A8]">{s.sub}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* =========================================================
          TRUST STRIP
      ========================================================= */}
            <section className="border-y border-[#EAECF2] bg-[#FAFAFC]">
                <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8">
                    <p className="text-center text-[11px] font-medium uppercase tracking-[0.24em] text-[#8B92A8]">
                        Trusted by founders & teams building with
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-medium text-[#475069]">
                        {["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Stripe", "Supabase"].map(
                            (name) => (
                                <span
                                    key={name}
                                    className="cursor-default transition hover:text-[#0A0E27]"
                                >
                                    {name}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* =========================================================
          DIFFERENCE
      ========================================================= */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                <div className="grid gap-10 lg:grid-cols-3">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B92A8]">
                            The difference
                        </p>
                        <h2 className="mt-3 text-3xl font-medium tracking-tight text-[#0A0E27] sm:text-4xl">
                            Not another template.
                        </h2>
                    </div>
                    <div className="lg:col-span-2">
                        <p className="max-w-3xl text-xl leading-9 text-[#475069] sm:text-2xl">
                            Your website is often the first sales conversation your company has with a
                            prospect. We treat it like a{" "}
                            <span className="bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] bg-clip-text font-medium text-transparent">
                                business asset
                            </span>{" "}
                            — not a collection of pretty sections.
                        </p>
                    </div>
                </div>
            </section>

            {/* =========================================================
          SERVICES
      ========================================================= */}
            <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B92A8]">
                            What we build
                        </p>
                        <h2 className="mt-3 text-4xl font-medium tracking-tight text-[#0A0E27] sm:text-5xl">
                            Built around your business.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-7 text-[#475069]">
                        From a high-converting marketing site to a complex web platform, we build the
                        right experience for the job.
                    </p>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-2">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className="group relative overflow-hidden rounded-2xl border border-[#EAECF2] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-transparent hover:shadow-[0_25px_60px_-25px_rgba(59,91,255,0.35)] sm:p-8"
                        >
                            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] opacity-0 transition group-hover:opacity-100" />
                            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-[#3B5BFF]/10 to-[#7C3AED]/0 opacity-0 blur-2xl transition group-hover:opacity-100" />

                            <div className="relative flex items-start justify-between">
                                <span className="grid h-12 w-12 place-items-center rounded-xl border border-[#EAECF2] bg-[#FAFAFC] text-[#3B5BFF] transition group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#3B5BFF] group-hover:to-[#7C3AED] group-hover:text-white">
                                    {service.icon}
                                </span>
                                <span className="text-xs font-medium text-[#8B92A8]">0{index + 1}</span>
                            </div>

                            <h3 className="relative mt-8 text-2xl font-medium tracking-tight text-[#0A0E27]">
                                {service.title}
                            </h3>
                            <p className="relative mt-3 max-w-md text-sm leading-7 text-[#475069]">
                                {service.description}
                            </p>

                            <div className="relative mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#FAFAFC] px-3 py-1 text-xs font-medium text-[#0A0E27]">
                                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#3B5BFF] to-[#7C3AED]" />
                                {service.outcome}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* =========================================================
          PROCESS — TIMELINE
      ========================================================= */}
            <section id="process" className="border-y border-[#EAECF2] bg-[#FAFAFC]">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B92A8]">
                            Our process
                        </p>
                        <h2 className="mt-3 text-4xl font-medium tracking-tight text-[#0A0E27] sm:text-5xl">
                            Clear from day one.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-[#475069]">
                            No mystery handoffs. No endless revisions. A focused process designed to move
                            from idea to launch with confidence.
                        </p>
                    </div>

                    <div className="relative mt-14 grid gap-6 lg:grid-cols-4">
                        {/* connector line (desktop) */}
                        <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-[#3B5BFF]/30 via-[#7C3AED]/30 to-transparent lg:block" />

                        {process.map((item, i) => (
                            <div key={item.number} className="relative">
                                <div className="flex items-center gap-3 lg:block">
                                    <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white ring-1 ring-[#EAECF2]">
                                        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#3B5BFF] to-[#7C3AED] text-[11px] font-bold text-white">
                                            {i + 1}
                                        </span>
                                    </div>
                                    <span className="rounded-full border border-[#EAECF2] bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#475069] lg:hidden">
                                        {item.duration}
                                    </span>
                                </div>

                                <div className="mt-5 rounded-2xl border border-[#EAECF2] bg-white p-6 shadow-sm">
                                    <div className="hidden lg:block">
                                        <span className="rounded-full border border-[#EAECF2] bg-[#FAFAFC] px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-[#475069]">
                                            {item.duration}
                                        </span>
                                    </div>
                                    <h3 className="mt-4 text-xl font-medium text-[#0A0E27] lg:mt-3">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-7 text-[#475069]">
                                        {item.description}
                                    </p>
                                    <div className="mt-4 flex items-center gap-2 border-t border-[#EAECF2] pt-4 text-xs text-[#8B92A8]">
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                            <circle cx="6" cy="6" r="5" stroke="currentColor" />
                                            <path d="M6 3.5v3l2 1" stroke="currentColor" strokeLinecap="round" />
                                        </svg>
                                        {item.detail}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================================
          WORK
      ========================================================= */}
            <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B92A8]">
                            Selected work
                        </p>
                        <h2 className="mt-3 text-4xl font-medium tracking-tight text-[#0A0E27] sm:text-5xl">
                            Show the proof.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-7 text-[#475069]">
                        Real projects, real outcomes. Replace these with your live case studies,
                        screenshots, and measurable results.
                    </p>
                </div>

                <div className="mt-12 grid gap-5 lg:grid-cols-2">
                    {[
                        {
                            title: "SaaS Platform Rebuild",
                            result: "+68% demo bookings",
                            sector: "B2B SaaS · Series A",
                            metric1: ["LCP", "0.9s"],
                            metric2: ["Conversion", "4.2%"],
                            metric3: ["Sessions", "12k/mo"],
                        },
                        {
                            title: "D2C Brand Storefront",
                            result: "2.4× conversion rate",
                            sector: "E-commerce · ₹10Cr GMV",
                            metric1: ["AOV", "₹2,840"],
                            metric2: ["Checkout", "62%"],
                            metric3: ["Repeat", "34%"],
                        },
                    ].map((project, index) => (
                        <a
                            key={project.title}
                            href="#contact"
                            className="group overflow-hidden rounded-2xl border border-[#EAECF2] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_30px_70px_-30px_rgba(59,91,255,0.35)]"
                        >
                            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#3B5BFF]/8 via-[#FAFAFC] to-[#7C3AED]/8 p-6">
                                <div className="h-full rounded-xl border border-[#EAECF2] bg-white p-5 shadow-sm">
                                    <div className="flex items-center justify-between text-[10px] font-medium text-[#8B92A8]">
                                        <span>AXENTRA CASE STUDY · 0{index + 1}</span>
                                        <span>{project.sector}</span>
                                    </div>

                                    <div className="mt-6 flex items-center gap-2">
                                        <span className="h-5 w-5 rounded bg-gradient-to-br from-[#3B5BFF] to-[#7C3AED]" />
                                        <div className="h-2 w-24 rounded-full bg-[#0A0E27]/25" />
                                    </div>

                                    <div className="mt-4 h-2 w-40 rounded-full bg-[#0A0E27]/10" />
                                    <div className="mt-2 h-2 w-32 rounded-full bg-[#0A0E27]/10" />

                                    <div className="mt-6 grid grid-cols-3 gap-2">
                                        {[project.metric1, project.metric2, project.metric3].map(([k, v]) => (
                                            <div
                                                key={k}
                                                className="rounded-lg border border-[#EAECF2] bg-[#FAFAFC] p-2.5"
                                            >
                                                <div className="text-[9px] font-medium uppercase tracking-wider text-[#8B92A8]">
                                                    {k}
                                                </div>
                                                <div className="mt-0.5 text-xs font-semibold text-[#0A0E27]">
                                                    {v}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] px-3 py-1 text-[10px] font-semibold text-white shadow-md shadow-[#3B5BFF]/30">
                                    {project.result}
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-7">
                                <div>
                                    <h3 className="text-xl font-medium text-[#0A0E27]">{project.title}</h3>
                                    <p className="mt-1 text-sm text-[#475069]">
                                        Read the full case study
                                    </p>
                                </div>
                                <span className="grid h-10 w-10 place-items-center rounded-full border border-[#EAECF2] text-[#0A0E27] transition group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#3B5BFF] group-hover:to-[#7C3AED] group-hover:text-white">
                                    <Arrow />
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            {/* =========================================================
          TESTIMONIALS
      ========================================================= */}
            <section className="border-y border-[#EAECF2] bg-[#FAFAFC]">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B92A8]">
                            Client voices
                        </p>
                        <h2 className="mt-3 text-4xl font-medium tracking-tight text-[#0A0E27] sm:text-5xl">
                            What founders say.
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-4 md:grid-cols-3">
                        {testimonials.map((t) => (
                            <figure
                                key={t.name}
                                className="flex flex-col rounded-2xl border border-[#EAECF2] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(59,91,255,0.3)]"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-0.5 text-[#FEBC2E]">
                                        {[0, 1, 2, 3, 4].map((i) => (
                                            <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <span className="rounded-full bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                                        {t.metric}
                                    </span>
                                </div>

                                <blockquote className="mt-5 flex-1 text-[15px] leading-7 text-[#0A0E27]">
                                    “{t.quote}”
                                </blockquote>

                                <figcaption className="mt-6 flex items-center gap-3 border-t border-[#EAECF2] pt-5">
                                    <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#3B5BFF] to-[#7C3AED] text-sm font-semibold text-white">
                                        {t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-[#0A0E27]">
                                            {t.name}, {t.role}
                                        </div>
                                        <div className="text-xs text-[#8B92A8]">{t.company}</div>
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================================
          WHY AXENTRA
      ========================================================= */}
            <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B92A8]">
                            Why Axentra
                        </p>
                        <h2 className="mt-3 text-4xl font-medium tracking-tight text-[#0A0E27] sm:text-5xl">
                            Built for people who care about the outcome.
                        </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {reasons.map((reason) => (
                            <div
                                key={reason.title}
                                className="rounded-2xl border border-[#EAECF2] bg-white p-6 shadow-sm transition hover:border-[#3B5BFF]/30"
                            >
                                <span className="text-2xl">{reason.icon}</span>
                                <h3 className="mt-4 font-medium text-[#0A0E27]">{reason.title}</h3>
                                <p className="mt-2 text-sm leading-7 text-[#475069]">
                                    {reason.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================================
          FAQ
      ========================================================= */}
            <section id="faq" className="border-y border-[#EAECF2] bg-[#FAFAFC]">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                    <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
                        <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B92A8]">
                                FAQ
                            </p>
                            <h2 className="mt-3 text-4xl font-medium tracking-tight text-[#0A0E27] sm:text-5xl">
                                Questions, answered.
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-[#475069]">
                                Still unsure? Drop us a line on the form below — we reply within 1
                                business day.
                            </p>
                        </div>

                        <div className="divide-y divide-[#EAECF2] rounded-2xl border border-[#EAECF2] bg-white">
                            {[
                                [
                                    "How long does a typical project take?",
                                    "Most marketing sites ship in 3–4 weeks. Web apps take 6–10 weeks depending on scope. You'll get a fixed timeline in writing before we start.",
                                ],
                                [
                                    "What does a project cost?",
                                    "Marketing sites start at ₹1.5L. Web applications typically range ₹3L–₹10L. We give you a fixed quote after the strategy call — no surprises.",
                                ],
                                [
                                    "Do you work with existing teams?",
                                    "Yes. We regularly plug into existing product teams as a design + engineering partner, or hand off clean code to your in-house developers.",
                                ],
                                [
                                    "What if I don't like the design?",
                                    "You see a Figma preview in week 1 before any code is written. We don't start building until you're happy with the direction.",
                                ],
                                [
                                    "Do you handle hosting and domains?",
                                    "Yes. We deploy to Vercel (or your preferred host), connect your domain, set up SSL and analytics — all included in the build phase.",
                                ],
                            ].map(([q, a], i) => (
                                <button
                                    key={q}
                                    type="button"
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full p-6 text-left transition hover:bg-[#FAFAFC] sm:p-7"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <span className="text-[15px] font-medium text-[#0A0E27]">{q}</span>
                                        <span
                                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#EAECF2] text-[#0A0E27] transition ${openFaq === i ? "rotate-45 bg-[#0A0E27] text-white" : ""
                                                }`}
                                        >
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                        </span>
                                    </div>
                                    {openFaq === i && (
                                        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#475069]">{a}</p>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
          CTA + FORM
      ========================================================= */}
            <section id="contact" className="px-5 py-20 sm:px-8 sm:py-24">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#0A0E27] shadow-2xl shadow-[#0A0E27]/30">
                    <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#3B5BFF]/30 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#7C3AED]/30 blur-3xl" />

                    <div className="relative grid lg:grid-cols-[1fr_.85fr]">
                        {/* Left: pitch + what you get */}
                        <div className="p-8 text-white sm:p-12 lg:p-16">
                            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
                                Start a conversation
                            </p>
                            <h2 className="mt-4 max-w-2xl text-4xl font-medium tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
                                Have a project in mind?
                            </h2>
                            <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/70">
                                Tell us what you're building, where you are today, and what success looks
                                like. You'll hear back within 1 business day with a clear next step.
                            </p>

                            {/* What you get in 24h */}
                            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                                <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">
                                    What you get in 24 hours
                                </div>
                                <div className="mt-4 space-y-3">
                                    {whatYouGet.map((item) => (
                                        <div key={item} className="flex gap-3 text-sm text-white/85">
                                            <Check light />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
                                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                    <div className="text-2xl font-semibold">
                                        <Counter to={98} suffix="%" />
                                    </div>
                                    <div className="mt-1 text-xs text-white/55">Would refer us</div>
                                </div>
                                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                    <div className="text-2xl font-semibold">
                                        <Counter to={24} suffix="h" />
                                    </div>
                                    <div className="mt-1 text-xs text-white/55">Reply time</div>
                                </div>
                            </div>
                        </div>

                        {/* Right: form */}
                        <form
                            className="border-t border-white/10 bg-[#0A0E27]/95 p-8 backdrop-blur sm:p-12 lg:border-l lg:border-t-0"
                            action="/api/contact"
                            method="POST"
                        >
                            <div className="grid gap-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <label className="grid gap-2 text-sm">
                                        <span className="text-white/70">Name</span>
                                        <input
                                            name="name"
                                            required
                                            className="h-12 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-white outline-none transition placeholder:text-white/30 focus:border-[#7C3AED] focus:bg-white/[0.08]"
                                            placeholder="Your name"
                                        />
                                    </label>

                                    <label className="grid gap-2 text-sm">
                                        <span className="text-white/70">Work email</span>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            className="h-12 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-white outline-none transition placeholder:text-white/30 focus:border-[#7C3AED] focus:bg-white/[0.08]"
                                            placeholder="you@company.com"
                                        />
                                    </label>
                                </div>

                                <label className="grid gap-2 text-sm">
                                    <span className="text-white/70">What do you need?</span>
                                    <select
                                        name="service"
                                        className="h-12 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-white/90 outline-none transition focus:border-[#7C3AED]"
                                    >
                                        <option className="bg-[#0A0E27]">Business Website</option>
                                        <option className="bg-[#0A0E27]">Web Application</option>
                                        <option className="bg-[#0A0E27]">E-commerce</option>
                                        <option className="bg-[#0A0E27]">Website Revamp</option>
                                    </select>
                                </label>

                                <label className="grid gap-2 text-sm">
                                    <span className="text-white/70">Estimated budget</span>
                                    <select
                                        name="budget"
                                        className="h-12 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-white/90 outline-none transition focus:border-[#7C3AED]"
                                    >
                                        <option className="bg-[#0A0E27]">₹1L – ₹2L</option>
                                        <option className="bg-[#0A0E27]">₹2L – ₹5L</option>
                                        <option className="bg-[#0A0E27]">₹5L – ₹10L</option>
                                        <option className="bg-[#0A0E27]">₹10L+</option>
                                        <option className="bg-[#0A0E27]">Not sure yet</option>
                                    </select>
                                </label>

                                <label className="grid gap-2 text-sm">
                                    <span className="text-white/70">
                                        Tell us about the project{" "}
                                        <span className="text-white/40">(optional)</span>
                                    </span>
                                    <textarea
                                        name="message"
                                        rows={4}
                                        className="resize-none rounded-xl border border-white/10 bg-white/[0.05] p-4 text-white outline-none transition placeholder:text-white/30 focus:border-[#7C3AED] focus:bg-white/[0.08]"
                                        placeholder="What are you looking to build?"
                                    />
                                </label>

                                <button
                                    type="submit"
                                    className="group mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B5BFF] to-[#7C3AED] px-5 text-sm font-semibold text-white shadow-lg shadow-[#3B5BFF]/30 transition hover:-translate-y-0.5 hover:shadow-[#7C3AED]/50"
                                >
                                    Get My Free Consultation
                                    <Arrow className="transition group-hover:translate-x-0.5" />
                                </button>

                                <div className="flex items-center justify-center gap-2 text-[11px] text-white/40">
                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                        <rect x="1.5" y="4" width="7" height="5" rx="1" stroke="currentColor" />
                                        <path d="M3 4V2.5a2 2 0 0 1 4 0V4" stroke="currentColor" />
                                    </svg>
                                    Your info stays private. No spam, ever.
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* =========================================================
          FOOTER
      ========================================================= */}
            <footer className="border-t border-[#EAECF2] bg-[#FAFAFC]">
                <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
                    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                        <div>
                            <div className="flex items-center gap-2.5 font-semibold tracking-tight">
                                <Logo />
                                <span className="text-[15px] text-[#0A0E27]">Axentra Labs</span>
                            </div>
                            <p className="mt-5 max-w-xs text-sm leading-7 text-[#475069]">
                                We build premium, high-converting websites and web apps for founders who
                                care about outcomes.
                            </p>
                            <div className="mt-6 flex items-center gap-2 text-xs text-[#8B92A8]">
                                <span className="flex h-2 w-2">
                                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                </span>
                                Available for 3 projects this quarter
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0A0E27]">
                                Services
                            </h4>
                            <ul className="mt-4 space-y-2.5 text-sm text-[#475069]">
                                {[
                                    "Conversion Websites",
                                    "Web Applications",
                                    "E-commerce Stores",
                                    "Website Revamps",
                                ].map((s) => (
                                    <li key={s}>
                                        <a href="#services" className="transition hover:text-[#0A0E27]">
                                            {s}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0A0E27]">
                                Company
                            </h4>
                            <ul className="mt-4 space-y-2.5 text-sm text-[#475069]">
                                {[
                                    ["About", "#about"],
                                    ["Process", "#process"],
                                    ["Work", "#work"],
                                    ["FAQ", "#faq"],
                                ].map(([label, href]) => (
                                    <li key={label}>
                                        <a href={href} className="transition hover:text-[#0A0E27]">
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0A0E27]">
                                Get in touch
                            </h4>
                            <ul className="mt-4 space-y-2.5 text-sm text-[#475069]">
                                <li>
                                    <a href="mailto:hello@axentra.dev" className="transition hover:text-[#0A0E27]">
                                        hello@axentra.dev
                                    </a>
                                </li>
                                <li>
                                    <a href="#contact" className="transition hover:text-[#0A0E27]">
                                        Book a free call
                                    </a>
                                </li>
                            </ul>
                            <div className="mt-5 flex gap-2">
                                {["in", "X", "GH"].map((s) => (
                                    <a
                                        key={s}
                                        href="#"
                                        className="grid h-9 w-9 place-items-center rounded-full border border-[#EAECF2] bg-white text-xs font-semibold text-[#475069] transition hover:border-transparent hover:bg-gradient-to-br hover:from-[#3B5BFF] hover:to-[#7C3AED] hover:text-white"
                                    >
                                        {s}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col gap-3 border-t border-[#EAECF2] pt-6 text-xs text-[#8B92A8] sm:flex-row sm:items-center sm:justify-between">
                        <span>© {new Date().getFullYear()} Axentra Labs. All rights reserved.</span>
                        <span>Built with Next.js · TypeScript · Tailwind CSS</span>
                    </div>
                </div>
            </footer>
        </main>
    );
}
