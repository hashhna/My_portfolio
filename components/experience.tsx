"use client"

export default function Experience() {
  const experiences = [
    {
      company: "Eizie Innovations",
      location: "Ontario, Canada",
      position: "Content Creator & Video Presenter",
      startDate: "January 2025",
      endDate: "Present",
      achievements: [
        "Created and presented engaging video content increasing audience engagement by 45%",
        "Developed and implemented multimedia content strategy for brand awareness",
        "Produced professional video presentations showcasing products and services",
        "Collaborated with marketing team to deliver strategic content campaigns",
        "Managed social media presence and audience interactions",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Professional <span className="text-primary">Experience</span>
          </h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className="p-8 bg-card rounded-xl border border-border hover:border-primary/50 transition-all animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary">{exp.company}</h3>
                  <p className="text-lg font-semibold mt-1">{exp.position}</p>
                  <p className="text-foreground/70">{exp.location}</p>
                </div>
                <div className="text-sm text-foreground/70 font-medium">
                  {exp.startDate} — {exp.endDate}
                </div>
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex gap-3 text-foreground/80">
                    <span className="text-primary font-bold mt-1">→</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
