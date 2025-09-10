import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function PromoBanner() {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-r from-emerald-600 to-cyan-600 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-white"
        >
          Start Your Wellness Journey Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-4 max-w-2xl mx-auto text-lg text-emerald-100"
        >
          Sign up now and receive a free personalized health assessment powered
          by AI-driven insights.
        </motion.p>

        <div className="mt-6">
          <button
            onClick={() => navigate("/login")}   // ✅ fixed
            className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-emerald-600 shadow-sm transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-white"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
