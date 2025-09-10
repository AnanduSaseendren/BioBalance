import React from "react";
import { motion } from "framer-motion";

const specialties = [
  { title: "Fitness Coaching", desc: "Personalized workout plans and progress tracking." },
  { title: "Nutrition Guidance", desc: "Tailored meal plans and healthy eating habits." },
  { title: "Mental Wellness", desc: "Mindfulness, stress relief, and better sleep." },
  { title: "Medical Insights", desc: "Track vitals and connect with professionals." },
];

export default function Specialties() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-tr from-emerald-50 via-white to-cyan-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-emerald-950/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl"
        >
          Our <span className="text-cyan-600">Specialties</span>
        </motion.h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-lg hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-zinc-600 dark:text-zinc-300">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
