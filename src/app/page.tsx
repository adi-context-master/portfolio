"use client";

import { useState, useEffect, useRef } from "react";

/* ───────────── ASCII LOGO ───────────── */
const ASCII_LOGO = `
 █████╗ ██████╗ ██╗████████╗██╗   ██╗ █████╗
██╔══██╗██╔══██╗██║╚══██╔══╝╚██╗ ██╔╝██╔══██╗
███████║██║  ██║██║   ██║    ╚████╔╝ ███████║
██╔══██║██║  ██║██║   ██║     ╚██╔╝  ██╔══██║
██║  ██║██████╔╝██║   ██║      ██║   ██║  ██║
╚═╝  ╚═╝╚═════╝ ╚═╝   ╚═╝      ╚═╝   ╚═╝  ╚═╝`;

/* ───────────── TYPEWRITER HOOK ───────────── */
function useTypewriter(text: string, speed = 40, delay = 800) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let interval: NodeJS.Timeout;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
    }, delay);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, delay]);

  return { displayed, done };
}

/* ───────────── INTERSECTION OBSERVER HOOK ───────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/* ───────────── PROGRESS BAR COMPONENT ───────────── */
function ProgressBar({
  label,
  pct,
  animate,
}: {
  label: string;
  pct: number;
  animate: boolean;
}) {
  const filled = Math.round((pct / 100) * 20);
  const empty = 20 - filled;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 font-mono text-sm">
      <span className="text-secondary glow-amber w-full sm:w-48 shrink-0 uppercase tracking-wider text-xs">
        {label}
      </span>
      <span className="text-primary glow">
        [
        <span
          className="inline-block overflow-hidden transition-all duration-1000"
          style={{ width: animate ? `${filled}ch` : 0 }}
        >
          {"█".repeat(filled)}
        </span>
        <span className="text-muted">{"░".repeat(empty)}</span>]
      </span>
      <span className="text-muted text-xs">{pct}%</span>
    </div>
  );
}

/* ───────────── SECTION WINDOW COMPONENT ───────────── */
function Window({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={`border border-muted bg-bg ${className} ${
        visible ? "fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: "0.1s" }}
    >
      <div className="border-b border-muted px-4 py-2 flex items-center gap-2">
        <span className="text-muted text-xs">+---</span>
        <span className="text-secondary glow-amber text-xs uppercase tracking-widest font-bold">
          {title}
        </span>
        <span className="text-muted text-xs flex-1 text-right">---+</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}

/* ───────────── NAV COMPONENT ───────────── */
function Nav() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-muted bg-bg/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between font-mono text-xs">
        <span className="text-primary glow font-bold">
          aditya@portfolio:~$
        </span>
        <div className="hidden sm:flex items-center gap-6">
          {["about", "skills", "experience", "projects", "contact"].map(
            (s) => (
              <a
                key={s}
                href={`#${s}`}
                className="text-muted hover:text-primary hover:glow transition-colors uppercase tracking-wider glitch-hover"
              >
                ./{s}
              </a>
            )
          )}
        </div>
        <span className="text-muted">[{time}]</span>
      </div>
    </nav>
  );
}

/* ═══════════════════ MAIN PAGE ═══════════════════ */
export default function Home() {
  const hero = useTypewriter("Product Manager & AI Evangelist", 45, 1200);
  const { ref: skillsRef, visible: skillsVisible } = useInView();

  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-8 max-w-6xl mx-auto pt-16">
        <pre className="text-primary glow text-[0.45rem] sm:text-xs md:text-sm leading-tight select-none overflow-x-auto">
          {ASCII_LOGO}
        </pre>

        <div className="mt-8 space-y-3">
          <p className="text-muted text-xs">$ cat /etc/identity.conf</p>
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-primary glow uppercase tracking-wider">
            ADITYA PRATAP SINGH
          </h1>
          <div className="text-sm sm:text-lg md:text-xl text-secondary glow-amber h-8">
            <span>&gt; </span>
            {hero.displayed}
            <span className={`${hero.done ? "cursor-blink" : ""}`}>█</span>
          </div>
          <p className="text-muted text-xs sm:text-sm max-w-2xl leading-relaxed mt-4">
            Building at the intersection of product thinking and artificial
            intelligence. Shipping user-centric products powered by LLMs,
            computer vision, and data-driven decision making.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="border border-primary px-6 py-2 text-xs uppercase tracking-widest text-primary hover:bg-primary hover:text-bg transition-all font-bold glitch-hover"
          >
            [ INITIATE CONTACT ]
          </a>
          <a
            href="#projects"
            className="border border-muted px-6 py-2 text-xs uppercase tracking-widest text-muted hover:border-primary hover:text-primary transition-all glitch-hover"
          >
            [ VIEW PROJECTS ]
          </a>
        </div>

        <p className="mt-16 text-muted text-xs animate-bounce">
          ▼ scroll to explore
        </p>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="px-4 sm:px-8 max-w-6xl mx-auto py-20">
        <Window title="ABOUT.md">
          <div className="space-y-4 text-sm leading-relaxed">
            <p className="text-muted text-xs">$ cat ~/about.md</p>
            <p className="text-primary glow">
              Product Manager with a deep obsession for AI/ML and its real-world
              applications. I bridge the gap between cutting-edge AI research
              and products that people actually want to use.
            </p>
            <p className="text-primary/80">
              I believe the best products emerge when you combine rigorous
              product thinking — user empathy, data analysis, and strategic
              prioritization — with the transformative capabilities of
              artificial intelligence.
            </p>
            <div className="border-t border-muted pt-4 mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { label: "YEARS EXP", value: "5+" },
                { label: "PRODUCTS", value: "12+" },
                { label: "AI MODELS", value: "20+" },
                { label: "USERS", value: "1M+" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl sm:text-3xl font-bold text-secondary glow-amber">
                    {s.value}
                  </div>
                  <div className="text-muted text-xs mt-1 uppercase tracking-wider">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Window>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="px-4 sm:px-8 max-w-6xl mx-auto py-20">
        <Window title="SYSTEM STATUS">
          <p className="text-muted text-xs mb-6">
            $ sudo systemctl status skills.service
          </p>
          <div ref={skillsRef} className="space-y-3">
            {[
              { label: "Product Strategy", pct: 95 },
              { label: "AI / ML / LLMs", pct: 90 },
              { label: "User Research", pct: 88 },
              { label: "Data Analytics", pct: 85 },
              { label: "Prompt Engineering", pct: 92 },
              { label: "Roadmap Planning", pct: 90 },
              { label: "Stakeholder Mgmt", pct: 87 },
              { label: "Technical Writing", pct: 85 },
            ].map((s) => (
              <ProgressBar
                key={s.label}
                label={s.label}
                pct={s.pct}
                animate={skillsVisible}
              />
            ))}
          </div>
          <p className="text-muted text-xs mt-6">
            [OK] All services operational.
          </p>
        </Window>
      </section>

      {/* ── EXPERIENCE ── */}
      <section
        id="experience"
        className="px-4 sm:px-8 max-w-6xl mx-auto py-20"
      >
        <Window title="WORK HISTORY // git log --oneline">
          <div className="space-y-8">
            {[
              {
                hash: "a3f7c21",
                role: "Senior Product Manager — AI Products",
                org: "Tech Co.",
                period: "2022 – Present",
                desc: "Leading the AI product vertical. Shipped LLM-powered features to 500K+ users. Drove 3x improvement in user engagement through AI-driven personalization.",
                tags: ["LLMs", "Product Strategy", "Cross-Functional"],
              },
              {
                hash: "b8d2e15",
                role: "Product Manager — Data Platform",
                org: "Growth Startup",
                period: "2020 – 2022",
                desc: "Built the data analytics platform from 0→1. Defined the product roadmap, managed a team of 8 engineers, and achieved PMF within 6 months.",
                tags: ["0→1", "Data", "PMF"],
              },
              {
                hash: "c1a9f03",
                role: "Associate Product Manager",
                org: "Enterprise SaaS",
                period: "2018 – 2020",
                desc: "Owned the onboarding funnel and activation metrics. Improved activation rate by 40% through data-driven experimentation and UX redesign.",
                tags: ["Growth", "Experimentation", "UX"],
              },
            ].map((job) => (
              <div
                key={job.hash}
                className="border-l-2 border-muted pl-4 hover:border-primary transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-secondary glow-amber font-bold">
                    {job.hash}
                  </span>
                  <span className="text-muted">—</span>
                  <span className="text-primary glow font-bold uppercase">
                    {job.role}
                  </span>
                </div>
                <div className="text-muted text-xs mt-1">
                  @ {job.org} | {job.period}
                </div>
                <p className="text-primary/80 text-sm mt-2 leading-relaxed">
                  {job.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {job.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[0.65rem] border border-muted px-2 py-0.5 text-muted hover:text-primary hover:border-primary transition-colors uppercase"
                    >
                      --{t.toLowerCase().replace(/\s/g, "-")}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Window>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="px-4 sm:px-8 max-w-6xl mx-auto py-20">
        <Window title="~/PROJECTS">
          <p className="text-muted text-xs mb-6">$ ls -la ~/projects/</p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "ai-copilot",
                desc: "LLM-powered copilot for enterprise workflows. Reduced task completion time by 60% across 3 business units.",
                status: "[LIVE]",
                statusColor: "text-primary",
              },
              {
                name: "smart-search",
                desc: "Semantic search engine using embeddings and RAG. Replaced legacy keyword search with 45% higher relevance scores.",
                status: "[LIVE]",
                statusColor: "text-primary",
              },
              {
                name: "data-mesh",
                desc: "Self-serve analytics platform with natural language querying. Enabled non-technical stakeholders to generate insights.",
                status: "[LIVE]",
                statusColor: "text-primary",
              },
              {
                name: "vision-qc",
                desc: "Computer vision quality control system for manufacturing. Automated defect detection with 98.5% accuracy.",
                status: "[SHIPPED]",
                statusColor: "text-secondary",
              },
            ].map((p) => (
              <div
                key={p.name}
                className="border border-muted p-4 hover:border-primary transition-colors group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-primary glow font-bold text-sm">
                    ./{p.name}
                  </span>
                  <span
                    className={`text-xs font-bold ${p.statusColor} ${
                      p.statusColor === "text-primary" ? "glow" : "glow-amber"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="text-primary/70 text-xs leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </Window>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="px-4 sm:px-8 max-w-6xl mx-auto py-20">
        <Window title="ESTABLISH CONNECTION">
          <div className="space-y-6">
            <p className="text-muted text-xs">
              $ ssh aditya@connect --port=443
            </p>
            <p className="text-primary glow text-sm">
              Connection established. Choose your protocol:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  label: "EMAIL",
                  value: "hello@adityapratap.dev",
                  href: "mailto:hello@adityapratap.dev",
                },
                {
                  label: "LINKEDIN",
                  value: "/in/adityapratapsingh",
                  href: "https://linkedin.com/in/adityapratapsingh",
                },
                {
                  label: "TWITTER/X",
                  value: "@adityapratap",
                  href: "https://x.com/adityapratap",
                },
                {
                  label: "GITHUB",
                  value: "@adityapratap",
                  href: "https://github.com/adityapratap",
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-muted p-4 hover:border-primary hover:bg-primary/5 transition-all block glitch-hover"
                >
                  <div className="text-xs text-muted uppercase tracking-wider">
                    &gt; {c.label}
                  </div>
                  <div className="text-primary glow text-sm mt-1 font-bold">
                    {c.value}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Window>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-muted px-4 sm:px-8 max-w-6xl mx-auto py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <span>&gt; echo &quot;Built with Next.js + Tailwind CSS&quot;</span>
          <span>
            &copy; {new Date().getFullYear()} Aditya Pratap Singh
          </span>
          <span className="text-primary glow">
            EXIT_CODE=0 <span className="cursor-blink">█</span>
          </span>
        </div>
      </footer>
    </>
  );
}
