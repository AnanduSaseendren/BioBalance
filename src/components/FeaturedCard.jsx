import React from "react";
import { motion } from "framer-motion";

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeatureCard({ icon, title, desc, tag }) {
  return (
    <motion.div
      variants={item}
      className="rounded-2xl bg-white dark:bg-zinc-800 p-6 shadow-md hover:shadow-lg transition"
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">{title}</h3>
      {tag && (
        <span className="mt-1 inline-block text-sm font-medium text-blue-600 dark:text-blue-400">
          {tag}
        </span>
      )}
      <p className="mt-2 text-zinc-600 dark:text-zinc-300">{desc}</p>
    </motion.div>
  );
}
