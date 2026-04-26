import { motion } from "framer-motion"
import { resume } from "../data/portfolioData"

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-4">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
      >
        {resume.name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-gray-400 mt-4 text-lg"
      >
        Systems Analyst • Telecom Engineer • Full Stack Developer
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-gray-500 mt-6 max-w-2xl"
      >
        {resume.summary}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-8"
      >
        <a
          href="#projects"
          className="px-6 py-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/30 hover:scale-105 transition"
        >
          View Work
        </a>
      </motion.div>
    </section>
  )
}