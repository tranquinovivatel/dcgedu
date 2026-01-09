"use client"

import { motion } from "framer-motion"

export function MethodologyHero() {
  return (
    <section className="pt-32 pb-16 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Nossa Metodologia</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            CLIL: Aprendizagem Integrada de Conteúdo e Língua
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Conheça a metodologia que revolucionou o ensino de línguas e que utilizamos para garantir resultados
            excepcionais aos nossos estudantes.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
