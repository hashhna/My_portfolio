"use client"

import { Camera, Edit3, Share2, Mic, Users, MessageCircle, FileText, Sparkles } from "lucide-react"

export default function Skills() {
  const skills = [
    {
      icon: Camera,
      title: "Video Presentation",
      description: "On-camera delivery with confidence and authenticity",
    },
    {
      icon: Sparkles,
      title: "Content Creation",
      description: "Articles, short-form videos, reels, and multimedia",
    },
    {
      icon: Edit3,
      title: "Video Editing",
      description: "Professional editing and post-production",
    },
    {
      icon: Share2,
      title: "Social Media Strategy",
      description: "Strategic content planning and audience engagement",
    },
    {
      icon: Mic,
      title: "Event Hosting",
      description: "Engaging and dynamic event presentations",
    },
    {
      icon: Users,
      title: "Audience Engagement",
      description: "Building genuine connections with audiences",
    },
    {
      icon: MessageCircle,
      title: "Communication",
      description: "Clear and compelling storytelling",
    },
    {
      icon: FileText,
      title: "MS Office",
      description: "Word, presentations, and document management",
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Skills &<span className="text-primary"> Expertise</span>
          </h2>
          <p className="text-lg text-foreground/70">A diverse skill set to bring your vision to life</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <div
                key={skill.title}
                className="p-6 bg-background rounded-xl border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all animate-fade-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Icon className="text-primary mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">{skill.title}</h3>
                <p className="text-foreground/70 text-sm">{skill.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
