"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Network } from "lucide-react"
import { AutoContrastBadge } from "./badge"
const slides = [
  {
    id: 1,
    title: "DCG EDU",
    subtitle: "Holding Educacional & Tecnológica",
    description:
      "Representação e gestão estratégica de empresas nas áreas de educação e tecnologia em Angola.",
    cta: "Sobre a DCG",
    href: "#sobre", image: "/dcg-edu.jpg",
    overlay: "bg-indigo-300/15 backdrop-blur-[2px]",
  },
  {
    id: 2,
    title: "Vivatel",
    subtitle: "Soluções Tecnológicas",
    description:
      "A Vivatel é focada em resolver problemas tecnológicos com inovação, eficiência e confiança.",
    cta: "Conhecer Vivatel",
    href: "/vivatel",
    image: "/vivatel.jpg",
    overlay: "bg-cyan-400/20 backdrop-blur-[2px]",
  },
  {
    id: 3,
    title: "7Smiles",
    subtitle: "A maior rede de centros de línguas de Angola",
    description:
      "Ensino de Inglês e Alemão com certificação internacional e metodologia moderna.",
    cta: "Ver Cursos",
    href: "/7smiles",
    image: "/smiles.jpg",
    overlay: "bg-red-300/15 backdrop-blur-[2px]",
  },
]

export function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="relative min-w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* Overlay */}
            <div className={`absolute inset-0 ${slide.overlay}`} />

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="mx-auto max-w-7xl px-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-700 text-sm font-medium mb-6">
                 <AutoContrastBadge label="Em destaque" icon="🚀" />
              <Network className="w-4 h-4" />
              Holding Educacional & Tecnológica
            </span>
                <div className="max-w-2xl text-white">
                  <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
                    {slide.title}
                  </h1>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-4 opacity-90">
                    {slide.subtitle}
                  </h2>
                  <p className="text-lg opacity-90 mb-8">
                    {slide.description}
                  </p>
                  <Link
                    href={slide.href}
                    className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-white/90 transition"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full transition ${
              current === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
