"use client"

import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted">
      <div className="max-w-4xl mx-auto text-center animate-fade-up">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            ✨ Content Creator & Video Presenter
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
          Turning Ideas Into Stories That <span className="text-primary">Connect</span>
        </h1>

        <p className="text-lg sm:text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
          I craft compelling video content and present with authenticity. Storyteller, content creator, and video
          presenter helping brands connect with their audiences.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold"
          >
            Watch My Work <ArrowRight size={20} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors font-semibold"
          >
            Get In Touch
          </a>
        </div>

        {/* Hero Image */}
        {/* <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 blur-3xl rounded-3xl -z-10"></div>
          <img
            src="/portrait-of-confident-content-creator-woman.jpg"
            alt="Ashna Joshy - Content Creator"
            className="rounded-3xl w-full max-w-2xl mx-auto shadow-2xl"
          />
        </div> */}
      </div>
    </section>
  )
}
