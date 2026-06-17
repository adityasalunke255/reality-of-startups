"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

export default function ScoreGauge({ score = 0, label = "VALIDATION SCORE" }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Elastic ease out
      const eased = 1 - Math.pow(1 - progress, 4);
      setAnimatedScore(Math.round(score * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    const timer = setTimeout(() => requestAnimationFrame(animate), 300);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = 110;
  const stroke = 14;
  const cx = 150;
  const cy = 140;
  const startAngle = -210;
  const endAngle = 30;
  const totalAngle = endAngle - startAngle;
  const circumference = (totalAngle / 360) * 2 * Math.PI * radius;
  const fillPercent = animatedScore / 100;
  const dashOffset = circumference * (1 - fillPercent);

  const polarToCartesian = (angle) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const describeArc = (start, end) => {
    const s = polarToCartesian(end);
    const e = polarToCartesian(start);
    const largeArc = end - start <= 180 ? "0" : "1";
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${largeArc} 0 ${e.x} ${e.y}`;
  };

  const arcPath = describeArc(startAngle, endAngle);

  const getColor = (val) => {
    if (val >= 70) return { main: "#10b981", bg: "#d1fae5" };
    if (val >= 40) return { main: "#f59e0b", bg: "#fef3c7" };
    return { main: "#ef4444", bg: "#fee2e2" };
  };

  const getRiskLevel = (val) => {
    if (val >= 70) return "LOW RISK";
    if (val >= 40) return "MODERATE RISK";
    return "HIGH RISK";
  };

  const color = getColor(animatedScore);
  const risk = getRiskLevel(animatedScore);

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg width="300" height="190" viewBox="0 0 300 190">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="shadow">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* Track */}
        <path d={arcPath} fill="none" stroke="#e4e4e7" strokeWidth={stroke} strokeLinecap="round" />

        {/* Fill */}
        <path
          d={arcPath}
          fill="none"
          stroke={color.main}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          filter="url(#glow)"
          style={{ transition: "stroke-dashoffset 0.1s linear, stroke 0.3s ease" }}
        />

        {/* Score */}
        <text x={cx} y={cy - 8} textAnchor="middle" fill="#09090b" fontSize="48" fontWeight="800" letterSpacing="-3" fontFamily="var(--font-geist-sans), system-ui">
          {animatedScore}
        </text>
        <text x={cx + 28} y={cy - 28} textAnchor="start" fill="#a1a1aa" fontSize="16" fontWeight="600" fontFamily="var(--font-geist-sans), system-ui">
          /100
        </text>

        {/* Label */}
        <text x={cx} y={cy + 26} textAnchor="middle" fill="#a1a1aa" fontSize="10" fontWeight="700" letterSpacing="2" fontFamily="var(--font-geist-sans), system-ui">
          {label}
        </text>
      </svg>

      {/* Risk badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.4 }}
        className="mt-2 px-5 py-2 rounded-full text-xs font-bold tracking-wider border"
        style={{
          color: color.main,
          borderColor: color.main + "30",
          backgroundColor: color.bg,
        }}
      >
        {risk}
      </motion.div>
    </motion.div>
  );
}
