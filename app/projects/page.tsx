"use client";

import { useState } from "react";
import { FolderGit2, Terminal } from "lucide-react";
import { projects } from "@/lib/data";

const STATUS_STYLES: Record<string, string> = {
  green: "border-cyber-green/40 bg-cyber-green/10 text-cyber-green",
  cyan: "border-cyber-cyan/40 bg-cyber-cyan/10 text-cyber-cyan",
  purple: "border-cyber-purple/40 bg-cyber-purple/10 text-cyber-purple",
};

const ALL_TAGS = Array.from(new Set(projects.flatMap((p) => p.tags)));

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects;

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-3">
          <FolderGit2 size={20} className="text-cyber-purple" />
          <span className="font-mono text-xs text-cyber-purple tracking-widest uppercase">
            // projects
          </span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">
          Research <span className="gradient-text">Projects</span>
        </h1>
        <p className="text-slate-400 max-w-2xl">
          A collection of research and engineering projects spanning systems, ML,
          quantum computing, and NLP.
        </p>
      </div>

      {/* Tag filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => setActiveTag(null)}
          className={`font-mono text-xs px-3 py-1.5 rounded border transition-all ${
            activeTag === null
              ? "border-cyber-purple/60 bg-cyber-purple/10 text-cyber-purple"
              : "border-cyber-border text-slate-500 hover:border-slate-400 hover:text-slate-300"
          }`}
        >
          all
        </button>
        {ALL_TAGS.slice(0, 12).map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className={`font-mono text-xs px-3 py-1.5 rounded border transition-all ${
              activeTag === tag
                ? "border-cyber-cyan/60 bg-cyber-cyan/10 text-cyber-cyan"
                : "border-cyber-border text-slate-500 hover:border-slate-400 hover:text-slate-300"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="cyber-card rounded-2xl p-6 flex flex-col h-full group"
          >
            {/* Top row */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{project.icon}</span>
                <Terminal size={14} className="text-slate-600" />
              </div>
              <span
                className={`font-mono text-xs px-2.5 py-1 rounded-full border ${
                  STATUS_STYLES[project.statusColor]
                }`}
              >
                {project.status}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-white font-semibold text-base mb-2 group-hover:text-cyber-cyan transition-colors leading-snug">
              {project.title}
            </h3>

            {/* Venue */}
            <p className="font-mono text-xs text-slate-600 mb-3">{project.venue}</p>

            {/* Description */}
            <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-cyber-border/50">
              {project.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                  className={`cyber-tag cursor-pointer hover:scale-105 transition-transform ${
                    activeTag === tag ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="font-mono text-slate-500">
            No projects match{" "}
            <span className="text-cyber-cyan">"{activeTag}"</span>
          </p>
        </div>
      )}

      {/* Bottom note */}
      <div className="mt-16 cyber-card rounded-xl p-6 text-center">
        <p className="font-mono text-xs text-slate-500">
          <span className="text-cyber-cyan">$ </span>
          Looking for collaboration on ML for Systems or Quantum Computing?{" "}
          <a
            href="/contact"
            className="text-cyber-cyan hover:text-glow-cyan transition-all underline underline-offset-4"
          >
            Let&apos;s connect
          </a>
        </p>
      </div>
    </div>
  );
}
