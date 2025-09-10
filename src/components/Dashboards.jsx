import React from "react";
import { motion } from "framer-motion";

export default function Dashboards() {
  return (
    <section id="dashboards" className="relative py-20 sm:py-28 bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-zinc-900 dark:to-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Intuitive Dashboards
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
              Visualize your progress with sleek, real-time dashboards designed to keep you motivated and informed.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
          >
            <div className="h-64 w-full rounded-lg bg-gradient-to-tr from-emerald-100 to-cyan-100 dark:from-emerald-900/30 dark:to-cyan-900/30 flex items-center justify-center">
              <span className="text-zinc-500 dark:text-zinc-400">[ Dashboard Preview ]</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
