"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Problem", short: "P" },
  { label: "Customer", short: "C" },
  { label: "Competition", short: "Co" },
  { label: "Business", short: "B" },
  { label: "Founder", short: "F" },
];

export default function ProgressBar({ currentStep = 0 }) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-10">
      <div className="flex items-center justify-between">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <motion.div
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300",
                  i < currentStep && "bg-accent text-white",
                  i === currentStep && "bg-accent text-white ring-4 ring-accent/20",
                  i > currentStep && "bg-zinc-100 text-muted"
                )}
                initial={false}
                animate={
                  i === currentStep
                    ? { scale: [1, 1.15, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                {i < currentStep ? (
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Check className="w-4 h-4" strokeWidth={3} />
                  </motion.div>
                ) : (
                  i + 1
                )}
              </motion.div>
              <span
                className={cn(
                  "mt-2 text-[10px] font-semibold tracking-wide transition-colors duration-300",
                  i <= currentStep ? "text-accent" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 mx-3 mt-[-18px]">
                <div className="h-[2px] bg-zinc-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent rounded-full"
                    initial={false}
                    animate={{ width: i < currentStep ? "100%" : "0%" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
