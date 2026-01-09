"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart } from "lucide-react"
import { motion } from "framer-motion"

const values = [
  {
    icon: Target,
    title: "Missão",
    description:
      "Proporcionar ensino de línguas de excelência, utilizando metodologias inovadoras que preparem os nossos estudantes para um mundo globalizado.",
  },
  {
    icon: Eye,
    title: "Visão",
    description:
      "Ser a instituição de referência no ensino de línguas em Angola, reconhecida pela qualidade pedagógica e pelo sucesso dos nossos estudantes.",
  },
  {
    icon: Heart,
    title: "Valores",
    description:
      "Excelência, inovação, respeito pela diversidade, compromisso com o sucesso do estudante e integridade em todas as nossas acções.",
  },
]

export function AboutMission() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-serif font-bold text-foreground">A Nossa Identidade</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* History Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-card rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">A Nossa História</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Fundada com a missão de transformar vidas através do ensino de línguas, a 7Smile tornou-se rapidamente
                uma referência em Angola. O nosso compromisso com a qualidade levou-nos a estabelecer uma parceria
                estratégica com a Kaplan International, uma das maiores e mais respeitadas instituições de ensino de
                inglês do mundo.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Hoje, oferecemos cursos de Inglês e Alemão utilizando a metodologia CLIL (Content and Language
                Integrated Learning), que integra o ensino de conteúdos académicos com a aprendizagem de línguas,
                proporcionando uma experiência de aprendizagem mais rica e eficaz.
              </p>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img
                src="/classroom-students-celebrating-graduation-language.jpg"
                alt="Formatura de estudantes 7Smile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
