"use client"

import { motion } from "framer-motion"

export function ContactHero() {
  return (
    <section className="pt-32 pb-16 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Contacte-nos</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Estamos aqui para ajudar
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Tem alguma dúvida sobre os nossos cursos? Quer saber mais sobre a 7Smile? Entre em contacto connosco.
            Teremos todo o prazer em ajudá-lo.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
