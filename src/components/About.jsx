import { resume } from "../data/portfolioData"
import AnimatedSection from "./AnimatedSection"

export default function About() {
  return (
    <AnimatedSection>
      <section id="about" className="p-10 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>

          <p className="text-gray-400 max-w-3xl leading-relaxed">
            {resume.summary}
          </p>

          <div className="mt-6 text-gray-500 space-y-1">
            <p>{resume.contact.email}</p>
            <p>{resume.contact.phone}</p>
            <p>{resume.contact.location}</p>
          </div>
        </div>
      </section>
    </AnimatedSection>
  )
}