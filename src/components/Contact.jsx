import { resume } from "../data/portfolioData"
import AnimatedSection from "./AnimatedSection"

export default function Contact() {
  return (
    <AnimatedSection>
      <section id="contact" className="p-10 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Contact</h2>

          <div className="text-gray-400 mb-6">
            <p>{resume.contact.email}</p>
            <p>{resume.contact.phone}</p>
            <p>{resume.contact.location}</p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-4 max-w-md"
          >
            <input className="p-3 bg-gray-800 rounded" placeholder="Name" />
            <input className="p-3 bg-gray-800 rounded" placeholder="Email" />
            <textarea className="p-3 bg-gray-800 rounded" placeholder="Message" rows="4" />
            <button className="bg-blue-600 p-3 rounded hover:bg-blue-700 transition">
              Send
            </button>
          </form>
        </div>
      </section>
    </AnimatedSection>
  )
}