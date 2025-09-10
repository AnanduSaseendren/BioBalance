import React from "react";
import { motion } from "framer-motion";
import { FaRunning, FaHeart, FaBrain, FaAppleAlt } from "react-icons/fa"; 
import FeatureCard from "./FeaturedCard";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function Features() {
  const features = [
    {
      icon: <FaRunning className="text-blue-500 text-4xl" />,
      title: "Biometric Tracking",
      desc: "Monitor key metrics like steps, sleep, and heart rate with seamless device integration.",
      tag: "Smart Insights",
    },
    {
      icon: <FaHeart className="text-red-500 text-4xl" />,
      title: "Personalized Fitness",
      desc: "Receive adaptive workout recommendations aligned with your goals and performance.",
    },
    {
      icon: <FaBrain className="text-purple-500 text-4xl" />,
      title: "Mental Wellness",
      desc: "Balance body and mind with meditation and stress-management plans.",
      tag: "Mindful Living",
    },
    {
      icon: <FaAppleAlt className="text-green-500 text-4xl" />,
      title: "Nutrition Guidance",
      desc: "Get meal plans and dietary advice tailored to your health data.",
    },
  ];

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 🔹 Heading shown ONCE only */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Smarter Health, Better Living
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
            Unlock the power of your data with personalized health insights.
          </p>
        </div>

        {/* 🔹 Features Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-2"
        >
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
