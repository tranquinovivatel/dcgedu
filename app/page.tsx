"use client"

import Image from "next/image"
import Link from "next/link"

import { Calendar, ChevronRight, ArrowRight, Target, Rocket, ShieldCheck } from "lucide-react"
import { DIRECTOR, DEPARTMENTS, TESTIMONIALS, PARTNERS, EVENTS, BLOG } from "@/lib/constants"

import { HeroSlider } from "@/components//hero-slider"



import { Button } from "@/components/ui/button"
import { Building2, Globe, Network } from "lucide-react"
import { motion } from "framer-motion"

export default function Home() {

  const upcomingEvents = EVENTS.filter(event => event.status === "upcoming");
  const itemsToShow = [...upcomingEvents, BLOG[0]];

  return (
    <div className="flex flex-col">

        <main className="bg-background font-sans">
          
        <HeroSlider />


      {/* EMPRESAS */}
      <section id="empresas" className="py-32 border-t">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-center mb-16"
          >
            Empresas Representadas
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Vivatel */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-3xl border p-10 shadow-sm"
            >
              <h3 className="text-3xl font-bold mb-4 text-blue-700">Vivatel</h3>
              <p className="text-muted-foreground mb-6">
                Empresa especializada em <strong>soluções tecnológicas</strong>, focada em resolver problemas de conectividade, sistemas e infraestrutura digital.
              </p>
              <Button variant="outline">Visitar Vivatel</Button>
            </motion.div>

            {/* 7Smiles */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-3xl border p-10 shadow-sm"
            >
              <h3 className="text-3xl font-bold mb-4 text-orange-500">7Smiles</h3>
              <p className="text-muted-foreground mb-6">
                A <strong>maior rede de centros de línguas de Angola</strong>, referência em ensino de Inglês e Alemão, com certificação internacional.
              </p>
              <Button className="bg-orange-500 text-white hover:bg-orange-500/90">Visitar 7Smiles</Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-32 bg-muted/30">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-extrabold mb-6">Sobre a DCG EDU</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A DCG EDU atua como uma <strong>holding estratégica</strong>, responsável pela representação, gestão operacional,
            expansão de filiais e posicionamento de marcas nas áreas de educação e tecnologia, garantindo crescimento sustentável
            e excelência nos serviços prestados.
          </p>
        </div>
      </section>
    </main>
    </div>
  )
}
