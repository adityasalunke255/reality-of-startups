"use client";

import { motion } from "framer-motion";

export default function HealthBar({ label, value = 0, maxValue = 100, index = 0 }) {
  const percent = (value / maxValue) * 100;

  const getColor = (pct) => {
    if (pct >= 70) return { bar: "#10b981", bg: "#d1fae5" };
    if (pct >= 40) return { bar: "#f59e0b", bg: "#fef3c7" };
    return { bar: "#ef4444", bg: "#fee2e2" };
  };

  const color = getColor(percent);

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-foreground tracking-tight">{label}</span>
        <motion.span
          className="text-sm font-bold tabular-nums"
          style={{ color: color.bar }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          {value}
          <span className="text-muted-foreground font-normal">/{maxValue}</span>
        </motion.span>
      </div>
      <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: color.bg }}>
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color.bar }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, delay: index * 0.15 + 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}
