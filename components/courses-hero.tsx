"use client"

import { motion } from "framer-motion"

export function CoursesHero() {
  return (
    <section className="pt-32 pb-16 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Nossos Cursos</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Programas de línguas para todos os níveis
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Descubra o curso ideal para si. Oferecemos programas personalizados de Inglês e Alemão para crianças,
            adolescentes e adultos, com certificação internacional.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
