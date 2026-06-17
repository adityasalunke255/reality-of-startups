"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Zap, 
  Target, 
  TrendingUp, 
  Users, 
  ShieldAlert, 
  Lightbulb, 
  Map, 
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { BackgroundSnippet } from "@/components/ui/background-snippets";

const failureCards = [
  {
    icon: <AlertCircle className="w-5 h-5" />,
    title: "No Validation",
    desc: "42% of startups fail because they build products nobody actually wants to buy.",
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: "Ignored Competitors",
    desc: "19% fail because they get outcompeted by a more prepared, faster-moving rival.",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: "No Business Model",
    desc: "17% run out of cash because they never validated their unit economics.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Wrong Team",
    desc: "23% fail because founders lack the specific skills or commitment needed.",
  },
];

const features = [
  {
    icon: <CheckCircle2 className="w-5 h-5" />,
    title: "Validation Score",
    desc: "Get a quantified score from 0–100 based on hard data points, not gut feelings.",
  },
  {
    icon: <ShieldAlert className="w-5 h-5" />,
    title: "Risk Analysis",
    desc: "Identify critical blind spots before they become expensive, business-ending mistakes.",
  },
  {
    icon: <Lightbulb className="w-5 h-5" />,
    title: "AI Insights",
    desc: "Gemini-powered analysis of your market, customer fit, and competitive moat.",
  },
  {
    icon: <Map className="w-5 h-5" />,
    title: "30-Day Action Plan",
    desc: "A week-by-week roadmap specifically tailored to your startup's weaknesses.",
  },
];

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

export default function Home() {
  return (
    <div className="w-full relative">
      {/* ── Background Elements ── */}
      <BackgroundSnippet />

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-24">
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-8"
          >
            <Zap className="w-4 h-4 fill-accent" />
            Free AI-Powered Assessment
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.05] mb-6"
          >
            Stop building.
            <br />
            <span className="text-accent bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-light">
              Start validating.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Answer 17 hard questions. Get a brutally honest AI analysis of your
            startup idea — with a validation score, risk breakdown, and a
            personalized 30-day action plan.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/assessment" className="w-full sm:w-auto">
              <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 text-lg px-8 py-4">
                Start Assessment
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link href="/about" className="w-full sm:w-auto">
              <button className="btn-secondary w-full sm:w-auto text-lg px-8 py-4">
                Learn More
              </button>
            </Link>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 text-sm text-muted font-medium"
          >
            Takes 3 minutes · No signup required · 100% free
          </motion.p>
        </div>
      </section>

      {/* ── Why Startups Fail ── */}
      <section className="relative max-w-5xl mx-auto px-6 py-20 sm:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Why 90% of startups fail
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            The #1 reason isn&apos;t technology. It&apos;s building something nobody
            wants without validating first.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {failureCards.map((card, i) => (
            <motion.div key={card.title} variants={itemVariants} className="glass-card p-6 group">
              <div className="w-10 h-10 rounded-xl bg-danger-light text-danger flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                {card.icon}
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{card.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Features ── */}
      <section className="relative py-20 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-accent/[0.02] border-y border-accent/5" />
        
        <div className="relative max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              What you&apos;ll get
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A complete reality check powered by AI and structured startup methodology.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feat) => (
              <motion.div key={feat.title} variants={itemVariants} className="glass-card p-6 flex gap-4 group">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-accent-light/20 text-accent flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">{feat.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative max-w-5xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
          className="glass-card p-12 sm:p-16 rounded-[2rem] bg-gradient-to-b from-white to-accent/[0.02]"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Ready for your reality check?
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto mb-8">
            3 minutes is all it takes. Find out if your idea has what it takes
            before you invest months of effort.
          </p>
          <Link href="/assessment">
            <button className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
              Start Assessment
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
