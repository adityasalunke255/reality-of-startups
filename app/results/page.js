"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  AlertOctagon, 
  Target, 
  CalendarDays,
  RotateCcw,
  Sparkles
} from "lucide-react";
import ScoreGauge from "@/components/ScoreGauge";
import HealthBar from "@/components/HealthBar";
import LoadingSkeleton from "@/components/LoadingSkeleton";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function ResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("startup-results");
    if (stored) {
      setTimeout(() => {
        setResults(JSON.parse(stored));
        setLoading(false);
      }, 400); // Shorter delay since we use Sonner now
    } else {
      router.push("/assessment");
    }
  }, [router]);

  if (loading) return <LoadingSkeleton />;
  if (!results) return null;

  const {
    overall_score,
    category_scores,
    strengths,
    risks,
    competitor_analysis,
    action_plan,
  } = results;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 sm:py-20">
      
      {/* ── Header ── */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold tracking-wide uppercase mb-6">
          <Sparkles className="w-4 h-4" />
          Analysis Complete
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Your Reality Check
        </h1>
        <p className="text-lg text-muted-foreground">
          Here is the unfiltered truth about your startup idea.
        </p>
      </motion.div>

      {/* ── Top Section: Gauge & Health Bars ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        
        {/* Gauge */}
        <motion.div 
          className="lg:col-span-5 glass-card p-8 flex flex-col items-center justify-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full pointer-events-none" />
          <ScoreGauge score={overall_score} />
        </motion.div>

        {/* Health Bars */}
        <motion.div 
          className="lg:col-span-7 glass-card p-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-accent" />
            Category Breakdown
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {category_scores &&
              Object.entries(category_scores).map(([key, val], i) => (
                <HealthBar key={key} label={key} value={val} index={i} />
              ))}
          </div>
        </motion.div>
      </div>

      {/* ── Strengths & Risks ── */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
      >
        {/* Strengths */}
        <motion.div variants={itemVariants} className="glass-card p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-success-light/30 rounded-bl-full pointer-events-none" />
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-success-light text-success flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Top Strengths</h3>
          </div>
          <ul className="space-y-4">
            {strengths?.map((s, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span className="shrink-0 w-6 h-6 rounded-full bg-success-light text-success flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-foreground leading-relaxed pt-0.5">{s}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Risks */}
        <motion.div variants={itemVariants} className="glass-card p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-danger-light/30 rounded-bl-full pointer-events-none" />
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-danger-light text-danger flex items-center justify-center">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Critical Risks</h3>
          </div>
          <ul className="space-y-4">
            {risks?.map((r, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span className="shrink-0 w-6 h-6 rounded-full bg-danger-light text-danger flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-foreground leading-relaxed pt-0.5">{r}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* ── Competitor Analysis ── */}
      {competitor_analysis && (
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate="show"
          className="glass-card p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-light/20 text-accent flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">Competitor Landscape</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-5 rounded-2xl bg-card-hover border border-border">
              <h4 className="text-sm font-bold text-foreground mb-2 uppercase tracking-wider">
                Direct Competitors
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {competitor_analysis.direct}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-card-hover border border-border">
              <h4 className="text-sm font-bold text-foreground mb-2 uppercase tracking-wider">
                Indirect & Substitutes
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {competitor_analysis.indirect}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── 30-Day Action Plan ── */}
      {action_plan && (
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate="show"
          className="glass-card p-8 mb-12"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent-light/20 text-accent flex items-center justify-center">
              <CalendarDays className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">Your 30-Day Action Plan</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {action_plan.map((week, i) => (
              <div
                key={i}
                className="relative p-5 rounded-2xl border border-border bg-white hover:border-accent/30 transition-colors duration-300"
              >
                <div className="inline-block px-2.5 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest rounded mb-3">
                  {week.week}
                </div>
                <h4 className="text-sm font-bold mb-3">{week.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {week.tasks}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── Bottom CTA ── */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-center"
      >
        <p className="text-sm text-muted-foreground mb-6 font-medium">
          Make changes to your strategy?
        </p>
        <Link href="/assessment">
          <button className="btn-secondary px-8 py-3 inline-flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Retake Assessment
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
