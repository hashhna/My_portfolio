"use client"

import type React from "react"

import { Mail, Instagram, Linkedin, Youtube } from "lucide-react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:ashnajoshyv@gmail.com?subject=From ${formData.name}&body=${formData.message}`
    window.location.href = mailtoLink
  }

  const socials = [
    { icon: Mail, label: "Email", href: "mailto:ashnajoshyv@gmail.com" },
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/hashhnn?igsh=dGprZHVya2E4Z2Z5" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/ashna-v-0a9681389?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" },
  ]

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-lg text-foreground/70">Ready to collaborate? Get in touch with me</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 p-8 bg-card rounded-xl border border-border">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Get In Touch</h3>
              <p className="text-foreground/70 leading-relaxed mb-6">
                I'm always excited to hear about new projects and opportunities. Whether you want to collaborate or just
                say hello, feel free to reach out!
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Email</h4>
                <a href="mailto:ashnajoshyv@gmail.com" className="text-primary hover:underline">
                  ashnajoshyv@gmail.com
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Phone Number</h4>
                <p className="text-foreground/70">9961688374</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Location</h4>
                <p className="text-foreground/70">Nilambur, Malappuram, India</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socials.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="p-3 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                      title={social.label}
                    >
                      <Icon size={20} />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
