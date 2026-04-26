import { projects } from "../data/portfolioData"
import AnimatedSection from "./AnimatedSection"

export default function Projects() {
  return (
    <AnimatedSection>
      <section id="projects" className="p-10 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Projects</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <div key={i} className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition">
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-400">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  )
}