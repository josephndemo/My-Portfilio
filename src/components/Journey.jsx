import { motion } from "framer-motion"
import { journey } from "../data/portfolioData"
import AnimatedSection from "./AnimatedSection"

export default function Journey() {
  return (
    <AnimatedSection>
      <section id="experience" className="p-10 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Experience</h2>

          <div className="space-y-8">
            {journey.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="border-l-2 border-blue-500 pl-4"
              >
                <h3 className="font-semibold text-lg">{job.role}</h3>
                <p className="text-gray-400">{job.company} | {job.period}</p>

                <ul className="list-disc ml-5 mt-2 text-gray-500">
                  {job.points.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  )
}