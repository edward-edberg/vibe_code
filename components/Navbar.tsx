"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { href: "/", label: "~/home" },
  { href: "/publications", label: "~/papers" },
  { href: "/projects", label: "~/projects" },
  { href: "/contact", label: "~/contact" },
  { href: "/twin", label: "~/twin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cyber-darker/90 backdrop-blur-md border-b border-cyber-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Terminal
              size={18}
              className="text-cyber-cyan group-hover:animate-pulse"
            />
            <span className="font-mono text-sm text-cyber-cyan font-medium tracking-wider">
              edward<span className="text-cyber-purple">@</span>research
              <span className="cursor-blink text-cyber-cyan" />
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-mono text-xs px-4 py-2 rounded transition-all duration-200 ${
                    active
                      ? "text-cyber-cyan border border-cyber-cyan/30 bg-cyber-cyan/5 text-glow-cyan"
                      : "text-slate-400 hover:text-cyber-cyan hover:bg-cyber-cyan/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-cyber-cyan transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-cyber-darker/95 backdrop-blur-md border-b border-cyber-border">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block font-mono text-sm px-3 py-2 rounded transition-colors ${
                    active
                      ? "text-cyber-cyan bg-cyber-cyan/10"
                      : "text-slate-400 hover:text-cyber-cyan"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
