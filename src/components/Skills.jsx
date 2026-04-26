import { motion } from "framer-motion"
import { skills } from "../data/portfolioData"
import AnimatedSection from "./AnimatedSection"

export default function Skills() {
  return (
    <AnimatedSection>
      <section id="skills" className="p-10 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Skills</h2>

          <motion.div
            className="flex flex-wrap gap-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.05 } }
            }}
          >
            {skills.map((skill, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  show: { opacity: 1, scale: 1 }
                }}
                className="bg-gray-800 px-4 py-2 rounded-full hover:bg-blue-600 transition"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>
    </AnimatedSection>
  )
}