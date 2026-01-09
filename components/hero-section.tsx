"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Building2, Globe, Network } from "lucide-react"
import { motion } from "framer-motion"

export default function HeroSection() {
  return (
    <main className="bg-background font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-24 left-16 w-80 h-80 rounded-full blur-3xl bg-blue-500/20" />
          <div className="absolute bottom-24 right-16 w-96 h-96 rounded-full blur-3xl bg-orange-500/20" />
        </div>

        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-700 text-sm font-medium mb-6">
              <Network className="w-4 h-4" />
              Holding Educacional & Tecnológica
            </span>

            <h1 className="text-5xl font-extrabold tracking-tight leading-tight mb-6">
              DCG <span className="text-blue-700">EDU</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-xl">
              Empresa focada na <strong>representação, gestão estratégica e expansão de filiais</strong> nas áreas de educação e tecnologia em Angola.
            </p>

            <div className="flex gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-500/90 text-white" asChild>
                <Link href="#empresas">
                  Conhecer Empresas
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>

              <Button size="lg" variant="outline" asChild>
                <Link href="#sobre">Sobre a DCG</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="rounded-3xl bg-blue-700 text-white p-8 shadow-xl">
              <Globe className="w-10 h-10 mb-4" />
              <h3 className="text-2xl font-bold">Educação</h3>
              <p className="text-sm opacity-90 mt-2">Gestão da maior rede de centros de línguas de Angola.</p>
            </div>

            <div className="rounded-3xl bg-orange-500 text-white p-8 shadow-xl">
              <Building2 className="w-10 h-10 mb-4" />
              <h3 className="text-2xl font-bold">Tecnologia</h3>
              <p className="text-sm opacity-90 mt-2">Soluções tecnológicas inovadoras para empresas.</p>
            </div>
          </motion.div>
        </div>
      </section>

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
  )
}
