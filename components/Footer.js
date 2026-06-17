"use client";

import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-white/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 text-sm text-muted">
          <span className="font-semibold text-foreground tracking-tight">
            Aditya Salunke
          </span>
          <span className="hidden sm:inline text-border">·</span>
          <a
            href="mailto:adityasalunke2550@gmail.com"
            className="hover:text-accent transition-colors duration-200"
          >
            adityasalunke2550@gmail.com
          </a>
        </div>
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 bg-foreground text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-accent hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20"
        >
          <Zap className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
          Built for Digital Heroes
        </a>
      </div>
    </footer>
  );
}
