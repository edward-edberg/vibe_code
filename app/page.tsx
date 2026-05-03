"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Brain, Database, Zap, MapPin, GraduationCap, Briefcase } from "lucide-react";
import { siteConfig, publications, skills, experience } from "@/lib/data";

const TYPING_STRINGS = [
  "ML for Systems",
  "Memory Disaggregation",
  "Quantum Computing",
  "Storage Optimization",
  "Neural Networks",
];

function useTypewriter(strings: string[], speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, speed);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, speed / 2);
    } else {
      setDeleting(false);
      setIdx((i) => (i + 1) % strings.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx, strings, speed, pause]);

  return displayed;
}

function FloatingOrb({ className }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none animate-pulse-slow ${className}`}
    />
  );
}

const researchIcons = [
  { icon: Cpu, label: "Systems", color: "text-cyber-cyan" },
  { icon: Brain, label: "ML", color: "text-cyber-purple" },
  { icon: Database, label: "Storage", color: "text-cyber-green" },
  { icon: Zap, label: "Quantum", color: "text-yellow-400" },
];

export default function HomePage() {
  const typewriter = useTypewriter(TYPING_STRINGS);

  return (
    <div className="relative min-h-screen">
      {/* Ambient orbs */}
      <FloatingOrb className="w-96 h-96 bg-cyber-cyan/5 top-20 -left-32" />
      <FloatingOrb className="w-80 h-80 bg-cyber-purple/5 top-40 right-0" />
      <FloatingOrb className="w-64 h-64 bg-cyber-green/5 bottom-20 left-1/3" />

      {/* ─── Hero ─── */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-cyber-green/30 bg-cyber-green/5">
              <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
              <span className="font-mono text-xs text-cyber-green">PhD Student @ UW–Madison</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-2">
              <span className="text-white">Edward</span>
            </h1>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">Edberg Halim</span>
            </h1>

            <div className="font-mono text-lg text-slate-400 mb-6 h-8">
              <span className="text-slate-500">research focus: </span>
              <span className="text-cyber-cyan text-glow-cyan">{typewriter}</span>
              <span className="text-cyber-cyan animate-pulse">_</span>
            </div>

            <p className="text-slate-400 leading-relaxed mb-8 max-w-lg">
              {siteConfig.bio}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/publications"
                className="cyber-btn font-mono text-sm px-5 py-2.5 rounded flex items-center gap-2"
              >
                View Papers <ArrowRight size={14} />
              </Link>
              <Link
                href="/contact"
                className="font-mono text-sm px-5 py-2.5 rounded border border-cyber-purple/40 text-cyber-purple hover:bg-cyber-purple/10 transition-colors flex items-center gap-2"
              >
                Contact Me <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right: terminal card */}
          <div className="cyber-card rounded-xl p-0 overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-cyber-card border-b border-cyber-border">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="font-mono text-xs text-slate-500 ml-2">edward.profile</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-3">
              <div>
                <span className="text-cyber-purple">const</span>{" "}
                <span className="text-cyber-cyan">researcher</span>{" "}
                <span className="text-slate-400">= {"{"}</span>
              </div>
              <div className="pl-4 space-y-1">
                <div>
                  <span className="text-cyber-green">name</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-yellow-300">"Edward Edberg Halim"</span>
                  <span className="text-slate-400">,</span>
                </div>
                <div>
                  <span className="text-cyber-green">program</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-yellow-300">"PhD CS"</span>
                  <span className="text-slate-400">,</span>
                </div>
                <div>
                  <span className="text-cyber-green">institution</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-yellow-300">"UW–Madison"</span>
                  <span className="text-slate-400">,</span>
                </div>
                <div>
                  <span className="text-cyber-green">interests</span>
                  <span className="text-slate-400">: [</span>
                </div>
                {siteConfig.researchInterests.map((r, i) => (
                  <div key={i} className="pl-4">
                    <span className="text-orange-300">"{r}"</span>
                    {i < siteConfig.researchInterests.length - 1 && (
                      <span className="text-slate-400">,</span>
                    )}
                  </div>
                ))}
                <div><span className="text-slate-400">],</span></div>
                <div>
                  <span className="text-cyber-green">papers</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-cyber-cyan">3</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-cyber-green">venues</span>
                  <span className="text-slate-400">: [</span>
                  <span className="text-orange-300">"OSDI"</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-orange-300">"EMNLP"</span>
                  <span className="text-slate-400">]</span>
                </div>
              </div>
              <div><span className="text-slate-400">{"}"}</span></div>
              <div className="pt-2 border-t border-cyber-border text-slate-500 text-xs">
                <span className="text-cyber-cyan">// </span>
                open to collaboration & internships
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Research Focus ─── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="section-header">
          <h2 className="font-mono text-cyber-cyan text-sm tracking-widest uppercase">
            // research focus
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {researchIcons.map(({ icon: Icon, label, color }) => (
            <div key={label} className="cyber-card rounded-xl p-6 text-center group">
              <Icon size={32} className={`${color} mx-auto mb-3 group-hover:animate-pulse`} />
              <p className="font-mono text-sm text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Recent Publications ─── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="section-header">
          <h2 className="font-mono text-cyber-cyan text-sm tracking-widest uppercase">
            // selected publications
          </h2>
        </div>
        <div className="space-y-4">
          {publications.map((pub) => (
            <div key={pub.id} className="cyber-card rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded ${
                        pub.color === "cyan"
                          ? "bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/20"
                          : pub.color === "purple"
                          ? "bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/20"
                          : "bg-cyber-green/10 text-cyber-green border border-cyber-green/20"
                      }`}
                    >
                      {pub.venueShort}
                    </span>
                    <span className="text-slate-600 text-xs font-mono">{pub.year}</span>
                  </div>
                  <h3 className="text-white font-semibold text-sm md:text-base leading-snug mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-slate-500 text-xs font-mono mb-3 line-clamp-1">
                    {pub.authors.join(", ")}
                  </p>
                  {pub.highlight && (
                    <p className="text-slate-400 text-xs italic border-l-2 border-cyber-cyan/30 pl-3">
                      {pub.highlight}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-1 md:flex-col md:items-end">
                  {pub.tags.map((tag) => (
                    <span key={tag} className="cyber-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/publications"
            className="font-mono text-sm text-cyber-cyan hover:text-glow-cyan transition-all flex items-center justify-center gap-2"
          >
            View all publications <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ─── Skills ─── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="section-header">
          <h2 className="font-mono text-cyber-cyan text-sm tracking-widest uppercase">
            // technical skills
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="cyber-card rounded-xl p-5">
              <h3 className="font-mono text-xs text-cyber-purple uppercase tracking-wider mb-3">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="cyber-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Timeline snippet ─── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="section-header">
          <h2 className="font-mono text-cyber-cyan text-sm tracking-widest uppercase">
            // experience
          </h2>
        </div>
        <div className="space-y-3">
          {experience.map((e, i) => (
            <div key={i} className="flex gap-4 group">
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full mt-1.5 bg-cyber-cyan/60 group-hover:bg-cyber-cyan group-hover:shadow-cyber-cyan transition-all" />
                {i < experience.length - 1 && (
                  <div className="w-px flex-1 bg-cyber-border mt-1" />
                )}
              </div>
              <div className="pb-4">
                <p className="text-white text-sm font-medium">{e.role}</p>
                <div className="flex flex-wrap gap-3 mt-0.5">
                  <span className="font-mono text-xs text-cyber-purple flex items-center gap-1">
                    <MapPin size={10} /> {e.org}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{e.period}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
