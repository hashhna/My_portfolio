"use client"

import { Play } from "lucide-react"
import { useState } from "react"

export default function VideoShowcase() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const videos = [
    {
      id: "growthfolio",
      title: "Growthfolio Project Showcase",
      description: "Professional video presentation highlighting project features and benefits",
      client: "Growthfolio",
      embedUrl: "https://www.instagram.com/reel/DFDGifVJQi0/embed",
      thumbnail: "/professional-video-presentation.jpeg",
    },
    {
      id: "psyted",
      title: "Psyted Educational Series",
      description: "Informative video content on psychology and personal development",
      client: "Psyted",
      embedUrl: "https://www.instagram.com/reel/DMxXH9aPc-U/embed",
      thumbnail: "/educational-psychology-content.jpeg",
    },
    {
      id: "asiasoftlab",
      title: "Asiasoftlab Campaign Video",
      description: "Engaging promotional content for tech solutions and services",
      client: "Asiasoftlab",
      embedUrl: "https://www.instagram.com/reel/DNp1FoCx5CH/embed",
      thumbnail: "/tech-marketing-video.jpeg",
    },
  ]

  return (
    <section id="work" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">

        {/* Modal */}
        {selectedVideo ? (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative">
              <div className="aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={videos.find((v) => v.id === selectedVideo)?.embedUrl}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                ✕
              </button>
            </div>
          </div>
        ) : null}

        {/* Thumbnails */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className="group cursor-pointer animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedVideo(video.id)}
            >
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-video bg-muted">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                  <Play size={48} className="text-white group-hover:scale-110 transition-transform" fill="white" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-primary font-semibold">{video.client}</p>
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{video.title}</h3>
                <p className="text-foreground/70">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
