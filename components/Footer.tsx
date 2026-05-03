import Link from "next/link";
import { Github, Mail, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-cyber-border bg-cyber-darker/50 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-slate-500">
            <span className="text-cyber-cyan">edward@research</span>
            <span className="text-slate-600"> ~ $ </span>
            <span className="text-slate-400">echo "built with Next.js + ☕"</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:edwardedberg@cs.wisc.edu"
              className="text-slate-500 hover:text-cyber-cyan transition-colors"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://edwardedberg.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyber-purple transition-colors"
              aria-label="Website"
            >
              <Globe size={16} />
            </a>
          </div>

          <p className="font-mono text-xs text-slate-600">
            © {new Date().getFullYear()} Edward Edberg Halim
          </p>
        </div>
      </div>
    </footer>
  );
}
