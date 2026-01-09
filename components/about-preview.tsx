"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  "Aulas ao vivo pela internet com a mesma qualidade presencial",
  "Metodologia CLIL - aprendizagem interdisciplinar",
  "Professores capacitados e certificados",
  "Atendimento personalizado",
  "Certificação internacional Kaplan",
  "Turmas para todas as idades",
]

export function AboutPreview() {
  return (
    <section className="py-24 bg-background font-sans">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="/modern-language-school-classroom-with-students-stu.jpg"
                alt="Sala de aula 7Smile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[var(--color-7smile-blue-light)] text-[var(--color-7smile-blue-dark)] p-6 rounded-2xl shadow-lg">
              <div className="text-4xl font-extrabold tracking-tight">15+</div>
              <div className="text-sm">Anos de Experiência</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium uppercase tracking-wider text-[var(--color-7smile-blue-dark)]">
              Sobre a 7Smile
            </span>

            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight text-balance">
              Dedicados à excelência no ensino de línguas
            </h2>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              A 7Smile é uma instituição de ensino de línguas em Angola, oferecendo cursos de Inglês e Alemão com
              metodologia inovadora. Somos representantes oficiais da Kaplan em Angola, garantindo certificação
              internacional reconhecida mundialmente.
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="h-6 w-6 text-[var(--color-7smile-orange)] shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-[var(--color-7smile-orange)] hover:bg-[var(--color-7smile-orange)]/90 text-white"
              >
                <Link href="/sobre">
                  Conhecer Mais
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-[var(--color-7smile-blue-dark)]/30 text-[var(--color-7smile-blue-dark)]"
              >
                <Link href="/metodologia">Nossa Metodologia</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
