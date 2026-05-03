"use client";

import { useState } from "react";
import { BookOpen, ExternalLink, Users, Award } from "lucide-react";
import { publications } from "@/lib/data";

const ALL_TAGS = Array.from(new Set(publications.flatMap((p) => p.tags)));

export default function PublicationsPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? publications.filter((p) => p.tags.includes(activeTag))
    : publications;

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-3">
          <BookOpen size={20} className="text-cyber-cyan" />
          <span className="font-mono text-xs text-cyber-cyan tracking-widest uppercase">
            // publications
          </span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">
          Research <span className="gradient-text">Papers</span>
        </h1>
        <p className="text-slate-400 max-w-2xl">
          Published works spanning machine learning for systems, natural language processing,
          and computer vision. My name is{" "}
          <span className="text-cyber-cyan font-semibold">bolded</span> in author lists.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap gap-6 mt-6">
          {[
            { label: "Total Papers", value: publications.length },
            { label: "Venues", value: 2 },
            { label: "OSDI Papers", value: 1 },
            { label: "EMNLP Papers", value: 2 },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="font-mono text-2xl text-cyber-cyan font-bold">{value}</div>
              <div className="font-mono text-xs text-slate-500">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tag filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTag(null)}
          className={`font-mono text-xs px-3 py-1.5 rounded border transition-all ${
            activeTag === null
              ? "border-cyber-cyan/60 bg-cyber-cyan/10 text-cyber-cyan"
              : "border-cyber-border text-slate-500 hover:border-slate-400 hover:text-slate-300"
          }`}
        >
          all
        </button>
        {ALL_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className={`font-mono text-xs px-3 py-1.5 rounded border transition-all ${
              activeTag === tag
                ? "border-cyber-purple/60 bg-cyber-purple/10 text-cyber-purple"
                : "border-cyber-border text-slate-500 hover:border-slate-400 hover:text-slate-300"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Publications list */}
      <div className="space-y-6">
        {filtered.map((pub, index) => (
          <article key={pub.id} className="cyber-card rounded-2xl p-8 group">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Index number */}
              <div className="flex-shrink-0">
                <span className="font-mono text-4xl font-bold text-slate-800 group-hover:text-slate-700 transition-colors select-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Venue badge */}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span
                    className={`font-mono text-xs font-bold px-3 py-1 rounded-full border ${
                      pub.color === "cyan"
                        ? "border-cyber-cyan/40 bg-cyber-cyan/10 text-cyber-cyan"
                        : pub.color === "purple"
                        ? "border-cyber-purple/40 bg-cyber-purple/10 text-cyber-purple"
                        : "border-cyber-green/40 bg-cyber-green/10 text-cyber-green"
                    }`}
                  >
                    <Award size={10} className="inline mr-1" />
                    {pub.venueShort}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{pub.year}</span>
                </div>

                {/* Title */}
                <h2 className="text-white font-semibold text-lg leading-snug mb-3 group-hover:text-cyber-cyan transition-colors">
                  {pub.title}
                </h2>

                {/* Authors */}
                <div className="flex items-start gap-2 mb-4">
                  <Users size={12} className="text-slate-600 mt-0.5 flex-shrink-0" />
                  <p className="text-slate-500 text-xs font-mono leading-relaxed">
                    {pub.authors.map((author, i) => (
                      <span key={i}>
                        {author === "Edward Edberg Halim" ? (
                          <strong className="text-cyber-cyan font-bold">{author}</strong>
                        ) : (
                          author
                        )}
                        {i < pub.authors.length - 1 && ", "}
                      </span>
                    ))}
                  </p>
                </div>

                {/* Full venue */}
                <p className="text-slate-500 text-xs italic mb-4">
                  {pub.venue} ({pub.venueShort})
                </p>

                {/* Highlight */}
                {pub.highlight && (
                  <div className="flex items-start gap-2 mb-4 p-3 rounded-lg bg-cyber-card border border-cyber-border">
                    <span className="text-cyber-cyan text-xs font-mono flex-shrink-0">▸</span>
                    <p className="text-slate-300 text-sm">{pub.highlight}</p>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {pub.tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                      className={`cyber-tag hover:scale-105 transition-transform cursor-pointer ${
                        activeTag === tag ? "opacity-100" : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="font-mono text-slate-500">
            No papers match{" "}
            <span className="text-cyber-cyan">"{activeTag}"</span>
          </p>
        </div>
      )}
    </div>
  );
}
