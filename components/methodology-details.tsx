"use client"

import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Brain, Globe, Award, Lightbulb } from "lucide-react"
import { motion } from "framer-motion"

const clilPrinciples = [
  {
    icon: Brain,
    title: "Aprendizagem Dual",
    description:
      "Os estudantes aprendem simultaneamente um conteúdo académico e desenvolvem competências linguísticas, maximizando o tempo de estudo.",
  },
  {
    icon: Globe,
    title: "Contexto Real",
    description:
      "A língua é utilizada em contextos significativos e autênticos, tornando a aprendizagem mais relevante e memorável.",
  },
  {
    icon: BookOpen,
    title: "Interdisciplinaridade",
    description: "Disciplinas como artes, música, ciências e matemática são ensinadas através da língua estrangeira.",
  },
  {
    icon: Lightbulb,
    title: "Pensamento Crítico",
    description: "Desenvolve habilidades cognitivas de ordem superior enquanto pratica a língua em uso.",
  },
]

const paradigms = [
  {
    title: "Paradigma: Difusão do Inglês",
    points: [
      "Globalização e internacionalização",
      "Acesso à ciência e tecnologia",
      "Modernização e oportunidades profissionais",
      "Comunicação intercultural",
    ],
  },
  {
    title: "Paradigma: Ecologia das Línguas",
    points: [
      "Direitos humanos linguísticos",
      "Igualdade na comunicação",
      "Preservação da identidade cultural",
      "Incentivo ao multilinguismo",
    ],
  },
]

export function MethodologyDetails() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* What is CLIL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-2xl p-8 md:p-12 shadow-lg mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">O que é CLIL?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong className="text-foreground">Content and Language Integrated Learning</strong> (Ensino Integrado
                de Conteúdo e Língua) é uma metodologia que consiste em ministrar disciplinas como matemática, artes e
                ciências através da língua estrangeira.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Desta forma, além de fazer com que o aluno aprenda determinado conteúdo, ele também terá progresso no
                idioma. Isso possibilita com que os estudantes adquiram ao mesmo tempo habilidades de linguagem e
                conhecimentos em outras áreas académicas.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Esta abordagem é comprovadamente mais eficaz que métodos tradicionais, pois proporciona contextos reais
                e significativos para o uso da língua.
              </p>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img
                src="/interactive-language-classroom-students-engaged-le.jpg"
                alt="Metodologia CLIL em acção"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* CLIL Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-serif font-bold text-foreground">Princípios do CLIL</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {clilPrinciples.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-md">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4">
                    <principle.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{principle.title}</h3>
                  <p className="text-sm text-muted-foreground">{principle.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Paradigms */}
        <div className="grid md:grid-cols-2 gap-8">
          {paradigms.map((paradigm, index) => (
            <motion.div
              key={paradigm.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-foreground mb-6">{paradigm.title}</h3>
                  <ul className="space-y-3">
                    {paradigm.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 text-muted-foreground">
                        <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Kaplan Partnership */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0">
              <div className="w-32 h-32 bg-background/20 rounded-2xl flex items-center justify-center">
                <Award className="h-16 w-16" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Parceria com a Kaplan International</h3>
              <p className="opacity-90 leading-relaxed">
                Como representantes oficiais da Kaplan em Angola, os nossos estudantes têm acesso a certificação
                internacional reconhecida em todo o mundo. A Kaplan é uma das maiores e mais respeitadas empresas de
                educação do mundo, com mais de 80 anos de experiência e presença em mais de 30 países.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
