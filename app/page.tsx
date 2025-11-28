import Hero from "@/components/hero"
import About from "@/components/about"
import VideoShowcase from "@/components/video-showcase"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Contact from "@/components/contact"
import Navigation from "@/components/navigation"

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navigation />
      <Hero />
      <About />
      <VideoShowcase />
      <Skills />
      <Experience />
      <Contact />
    </main>
  )
}
