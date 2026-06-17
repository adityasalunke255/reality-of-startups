"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Loader2, Zap } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import { assessmentQuestions } from "@/lib/questions";

export default function AssessmentPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward

  const totalSteps = assessmentQuestions.length;
  const currentCategory = assessmentQuestions[currentStep];

  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const isStepComplete = () => {
    return currentCategory.questions.every((q) => {
      const answer = answers[q.id];
      if (q.type === "text") return answer && answer.trim().length > 0;
      return answer !== undefined && answer !== "";
    });
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const toastId = toast.loading("Analyzing your answers with Gemini AI...");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });

      if (!res.ok) throw new Error("Analysis failed");

      const data = await res.json();
      sessionStorage.setItem("startup-results", JSON.stringify(data));
      
      toast.success("Analysis complete!", { id: toastId });
      router.push("/results");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.", { id: toastId });
      setIsSubmitting(false);
    }
  };

  // Variants for sliding between steps
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
    },
    exit: (direction) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
    }),
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 sm:py-20">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
          Startup Assessment
        </h1>
        <p className="text-muted-foreground">
          Answer honestly. The harder the truth now, the cheaper the lesson.
        </p>
      </motion.div>

      {/* Progress */}
      <ProgressBar currentStep={currentStep} />

      {/* Animated Form Container */}
      <div className="relative mt-12 min-h-[500px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full"
          >
            {/* Category Header */}
            <div className="mb-8">
              <div className="inline-flex items-center px-3 py-1 rounded-md bg-accent/10 text-accent text-xs font-bold tracking-widest uppercase mb-3">
                Step {currentStep + 1} of {totalSteps}
              </div>
              <h2 className="text-2xl font-bold tracking-tight">
                {currentCategory.category}
              </h2>
              <div className="section-divider mt-4" />
            </div>

            {/* Questions */}
            <div className="space-y-6">
              {currentCategory.questions.map((q) => (
                <div key={q.id} className="glass-card p-6 sm:p-8">
                  <label className="block text-[1.05rem] font-semibold mb-5 leading-relaxed text-foreground">
                    {q.label}
                  </label>

                  {q.type === "text" ? (
                    <textarea
                      value={answers[q.id] || ""}
                      onChange={(e) => handleAnswer(q.id, e.target.value)}
                      placeholder={q.placeholder}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder-muted-foreground text-sm transition-all resize-none shadow-sm"
                    />
                  ) : (
                    <div className="space-y-3">
                      {q.options.map((opt) => {
                        const isSelected = answers[q.id] === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`radio-card ${isSelected ? "selected" : ""}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt.value}
                              checked={isSelected}
                              onChange={() => handleAnswer(q.id, opt.value)}
                              className="sr-only"
                            />
                            <div className="w-5 h-5 rounded-full border-[1.5px] border-muted-foreground flex items-center justify-center shrink-0 transition-colors bg-white">
                              {isSelected && (
                                <motion.div 
                                  layoutId={`dot-${q.id}`}
                                  className="w-2.5 h-2.5 rounded-full bg-accent" 
                                />
                              )}
                            </div>
                            <span className={isSelected ? "font-medium text-foreground" : "text-muted-foreground"}>
                              {opt.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <motion.div 
        layout
        className="flex items-center justify-between mt-10 pt-8 border-t border-border"
      >
        <button
          onClick={handleBack}
          disabled={currentStep === 0 || isSubmitting}
          className="btn-secondary px-6 py-3 flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {currentStep < totalSteps - 1 ? (
          <button
            onClick={handleNext}
            disabled={!isStepComplete()}
            className="btn-primary px-8 py-3 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next Step
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!isStepComplete() || isSubmitting}
            className="btn-primary px-8 py-3 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Get Reality Check
                <Zap className="w-4 h-4 fill-white" />
              </>
            )}
          </button>
        )}
      </motion.div>
    </div>
  );
}
