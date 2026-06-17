import Link from "next/link";
import { ArrowLeft, BrainCircuit, Rocket, Target } from "lucide-react";

export const metadata = {
  title: "About — Startup Reality Check",
  description: "Learn why Startup Reality Check was built and the mission behind it.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
      {/* Header */}
      <div className="mb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent font-medium transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
          About This Project
        </h1>
        <div className="section-divider" />
      </div>

      {/* Story */}
      <div className="space-y-8">
        <div className="glass-card p-8 sm:p-10">
          <h2 className="text-2xl font-bold mb-5 flex items-center gap-3">
            <Target className="w-6 h-6 text-accent" />
            Why I Built This
          </h2>
          <div className="space-y-4 text-foreground/80 leading-relaxed text-lg">
            <p>
              I realized that good technology alone isn&apos;t enough. Lack of market
              research destroys promising ideas before they launch. I&apos;ve seen
              talented developers spend months building products that nobody
              asked for — and I&apos;ve been guilty of it myself.
            </p>
            <p>
              Startup Reality Check exists to break that cycle. Instead of
              building first and hoping for the best, this tool forces you to
              confront the hard questions — about your market, your customers,
              your competition, and your own readiness — before you write a
              single line of code.
            </p>
            <p>
              The assessment is intentionally uncomfortable. The scoring is
              intentionally harsh. Because a 3-minute reality check is infinitely
              cheaper than a 6-month failed launch.
            </p>
          </div>
        </div>

        <div className="glass-card p-8 sm:p-10">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <BrainCircuit className="w-6 h-6 text-accent" />
            How It Works
          </h2>
          <div className="space-y-8">
            <div className="flex gap-5">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-accent text-white flex items-center justify-center text-base font-bold shadow-sm">
                1
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Answer 17 Questions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Across 5 critical categories: Problem Validation, Customer Validation,
                  Competition, Business Model, and Founder Readiness.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-accent text-white flex items-center justify-center text-base font-bold shadow-sm">
                2
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">AI Analyzes Your Answers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Multiple-choice answers produce a hard score. Text answers are
                  analyzed by the Gemini AI for deeper, contextual insights and pattern matching.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-accent text-white flex items-center justify-center text-base font-bold shadow-sm">
                3
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Get Your Reality Check Dashboard
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  A validation score, category breakdown, strengths, risks,
                  competitor analysis, and a personalized 30-day action plan.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 sm:p-10">
          <h2 className="text-xl font-bold mb-6 text-muted-foreground uppercase tracking-widest text-sm">
            Built By
          </h2>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xl font-bold">
              AS
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">Aditya Salunke</h3>
              <p className="text-muted-foreground">
                Builder · Problem Solver · Startup Enthusiast
              </p>
            </div>
          </div>
        </div>

        <div className="text-center pt-8">
          <Link href="/assessment">
            <button className="btn-primary px-10 py-4 text-lg inline-flex items-center gap-2">
              Take the Assessment
              <Rocket className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
