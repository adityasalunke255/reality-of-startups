"use client";

import { motion } from "framer-motion";

export default function LoadingSkeleton() {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-16">
      <motion.div
        className="flex flex-col items-center mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="skeleton w-48 h-6 mb-4" />
        <div className="skeleton w-64 h-4 mb-10" />
        <div className="skeleton w-72 h-52 rounded-2xl mb-4" />
        <div className="skeleton w-28 h-8 rounded-full" />
      </motion.div>

      <motion.div
        className="glass-card p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="skeleton w-44 h-5 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between">
                <div className="skeleton w-32 h-4" />
                <div className="skeleton w-14 h-4" />
              </div>
              <div className="skeleton w-full h-2 rounded-full" />
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <motion.div
            key={i}
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <div className="skeleton w-36 h-5 mb-5" />
            {[...Array(3)].map((_, j) => (
              <div key={j} className="flex gap-3 mb-3">
                <div className="skeleton w-5 h-5 rounded-full shrink-0" />
                <div className="flex-1 space-y-1">
                  <div className="skeleton w-full h-3" />
                  <div className="skeleton w-3/4 h-3" />
                </div>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
