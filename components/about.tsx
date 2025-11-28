"use client"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in">
            <img src="/professional-headshot-video-creator.jpeg" alt="Ashna Joshy" className="rounded-2xl shadow-xl w-full" />
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                About <span className="text-primary">Me</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>

            <p className="text-lg text-foreground/80 leading-relaxed">
              I'm Ashna, a passionate content creator and video presenter from Nilambur, Malappuram. With a natural
              on-screen presence and confidence, I transform ideas into compelling visual stories that resonate with
              audiences.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              Currently pursuing a Bachelor of Social Work at University of Calicut, I combine my education with my
              passion for content creation. My work spans video presentations, article writing, short-form content, and
              social media strategy.
            </p>

            <div className="pt-4">
              <h3 className="font-semibold text-foreground mb-3">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {["English", "Hindi", "Malayalam"].map((lang) => (
                  <span key={lang} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <p className="text-foreground/70">
                📍 <span className="font-semibold">Location:</span> Nilambur, Malappuram, India
              </p>
              <p className="text-foreground/70">
                🎓 <span className="font-semibold">Education:</span> Bachelor of Social Work, University of Calicut
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
