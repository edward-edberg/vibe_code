"use client";

import { useState } from "react";
import { Mail, Globe, MapPin, Send, Terminal, GraduationCap, Copy, Check } from "lucide-react";
import { siteConfig } from "@/lib/data";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    color: "text-cyber-cyan",
    borderColor: "border-cyber-cyan/20",
    bgColor: "bg-cyber-cyan/5",
    copyable: true,
  },
  {
    icon: Globe,
    label: "Website",
    value: siteConfig.website,
    href: `https://${siteConfig.website}`,
    color: "text-cyber-purple",
    borderColor: "border-cyber-purple/20",
    bgColor: "bg-cyber-purple/5",
    copyable: false,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Madison, Wisconsin, USA",
    href: null,
    color: "text-cyber-green",
    borderColor: "border-cyber-green/20",
    bgColor: "bg-cyber-green/5",
    copyable: false,
  },
  {
    icon: GraduationCap,
    label: "Institution",
    value: siteConfig.institution,
    href: "https://cs.wisc.edu",
    color: "text-yellow-400",
    borderColor: "border-yellow-400/20",
    bgColor: "bg-yellow-400/5",
    copyable: false,
  },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-3">
          <Terminal size={20} className="text-cyber-green" />
          <span className="font-mono text-xs text-cyber-green tracking-widest uppercase">
            // contact
          </span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">
          Get in <span className="gradient-text-green">Touch</span>
        </h1>
        <p className="text-slate-400 max-w-2xl">
          I&apos;m always open to discussing research collaborations, internship opportunities,
          or just chatting about ML and systems. Reach out!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left: contact cards */}
        <div>
          <h2 className="font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-6">
            // find me at
          </h2>
          <div className="space-y-4">
            {contactItems.map(({ icon: Icon, label, value, href, color, borderColor, bgColor, copyable }) => (
              <div
                key={label}
                className={`cyber-card rounded-xl p-5 flex items-center gap-4 border ${borderColor} ${bgColor}`}
              >
                <div className={`p-2.5 rounded-lg border ${borderColor}`}>
                  <Icon size={18} className={color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs text-slate-500 mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className={`font-mono text-sm ${color} hover:text-glow-cyan transition-all truncate block`}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className={`font-mono text-sm ${color} truncate`}>{value}</p>
                  )}
                </div>
                {copyable && (
                  <button
                    onClick={() => handleCopy(value)}
                    className="text-slate-600 hover:text-slate-300 transition-colors flex-shrink-0"
                    aria-label="Copy to clipboard"
                  >
                    {copied ? (
                      <Check size={14} className="text-cyber-green" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Availability */}
          <div className="mt-8 cyber-card rounded-xl p-6 border border-cyber-green/20 bg-cyber-green/5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-cyber-green animate-pulse" />
              <span className="font-mono text-xs text-cyber-green font-semibold uppercase tracking-wider">
                Currently Available
              </span>
            </div>
            <p className="text-slate-400 text-sm">
              Open to research collaborations, internship opportunities in ML/Systems,
              and academic discussions.
            </p>
          </div>
        </div>

        {/* Right: terminal message */}
        <div>
          <h2 className="font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-6">
            // about me
          </h2>
          <div className="cyber-card rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-cyber-card border-b border-cyber-border">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="font-mono text-xs text-slate-500 ml-2">about.sh</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-4">
              <div>
                <span className="text-slate-500">$ </span>
                <span className="text-cyber-cyan">whoami</span>
              </div>
              <div className="pl-4 text-slate-300 leading-relaxed text-xs">
                {siteConfig.bio}
              </div>
              <div>
                <span className="text-slate-500">$ </span>
                <span className="text-cyber-cyan">cat background.txt</span>
              </div>
              <div className="pl-4 text-slate-300 leading-relaxed text-xs">
                {siteConfig.bioExtended}
              </div>
              <div>
                <span className="text-slate-500">$ </span>
                <span className="text-cyber-cyan">cat interests.json</span>
              </div>
              <div className="pl-4">
                <span className="text-slate-400">{"["}</span>
                {siteConfig.researchInterests.map((r, i) => (
                  <div key={i} className="pl-4">
                    <span className="text-orange-300">"{r}"</span>
                    {i < siteConfig.researchInterests.length - 1 && (
                      <span className="text-slate-500">,</span>
                    )}
                  </div>
                ))}
                <span className="text-slate-400">{"]"}</span>
              </div>
              <div className="text-slate-600 text-xs border-t border-cyber-border pt-3">
                <span className="text-cyber-cyan">$ </span>
                <span className="cursor-blink" />
              </div>
            </div>
          </div>

          {/* CTA email */}
          <div className="mt-6">
            <a
              href={`mailto:${siteConfig.email}`}
              className="cyber-btn w-full font-mono text-sm py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <Send size={14} />
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
