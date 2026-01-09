"use client"

import { motion } from "framer-motion"

export function AboutHero() {
  return (
    <section className="pt-32 pb-16 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Sobre a 7Smile</span>
            <h1 className="mt-4 text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight text-balance">
              Dedicados à excelência no ensino de línguas em Angola
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              A 7Smile é uma instituição de ensino de línguas que acredita no poder transformador da educação. Desde a
              nossa fundação, temos ajudado centenas de angolanos a alcançar os seus sonhos através do domínio de novas
              línguas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img src="/modern-language-school-building-angola-exterior-pr.jpg" alt="Instalações 7Smile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg">
              <div className="text-4xl font-bold font-serif">7Smile</div>
              <div className="text-sm opacity-80">Angola</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
