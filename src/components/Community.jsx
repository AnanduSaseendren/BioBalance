import React from "react";
import { motion } from "framer-motion";

export default function Community() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-emerald-50 to-cyan-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl"
        >
          Join Our <span className="text-emerald-600">Wellness Community</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6 max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-300"
        >
          Connect with like-minded individuals, share your journey, and support
          each other in achieving better health & wellness.
        </motion.p>
        <div className="mt-8 flex justify-center">
          <button className="rounded-xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500">
            Join Now
          </button>
        </div>
      </div>
    </section>
  );
}
