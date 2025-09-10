import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate(); // ✅ get navigate function

  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-cyan-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-emerald-950/20">
      <div className="text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-zinc-900 dark:text-white sm:text-6xl"
        >
          Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">
            Personalized
          </span>{" "}
          Health & <br />
          Wellness Companion
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-6 max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-300"
        >
          Track biometrics, receive AI-driven recommendations, and transform
          your lifestyle with smart, data-driven insights.
        </motion.p>

        <div className="mt-8 flex justify-center gap-4">
          {/* ✅ Navigate to login on button click */}
          <button
            onClick={() => navigate("/login")}
            className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Get Started
          </button>

          <button className="rounded-xl px-6 py-3 text-sm font-medium ring-1 ring-zinc-300 transition hover:bg-zinc-50 dark:ring-zinc-700 dark:hover:bg-zinc-900">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
