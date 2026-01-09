"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, BookOpen, Users, Award, Globe } from "lucide-react"
import { motion } from "framer-motion"

const courses = [
  {
    id: "ingles",
    title: "Cursos de Inglês",
    description: "Do básico ao avançado, incluindo Business e certificações internacionais.",
    icon: BookOpen,
    features: ["Inglês para Crianças", "Business English", "Conversação", "IELTS / TOEFL"],
    href: "/cursos/ingles",
    accentColor: "text-7smile-blue-dark",
  },
  {
    id: "alemao",
    title: "Cursos de Alemão",
    description: "Aprenda alemão com metodologia própria e foco em certificações.",
    icon: Globe,
    features: ["Alemão A1–C2", "TestDaF", "Conversação", "Alemão Técnico"],
    href: "/cursos/alemao",
    accentColor: "text-7smile-blue-light",
  },
]

const highlights = [
  {
    icon: Users,
    title: "Turmas Reduzidas",
    description: "Máximo de 12 alunos por turma para atenção personalizada",
  },
  {
    icon: Award,
    title: "Certificação Internacional",
    description: "Certificados reconhecidos mundialmente através da Kaplan",
  },
  {
    icon: BookOpen,
    title: "Metodologia CLIL",
    description: "Aprenda conteúdos académicos através da língua estrangeira",
  },
]

export function CoursesPreview() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Nossos Cursos
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
              Domine uma nova língua com a 7Smile
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Programas personalizados para cada nível e objetivo, com professores certificados.
            </p>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full border border-border/70 bg-card rounded-xl transition-all hover:shadow-lg hover:border-foreground/20">
                <CardContent className="p-6">
                  
                  {/* Header do Card */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`rounded-xl p-3 bg-muted ${course.accentColor}`}>
                      <course.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-foreground">{course.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">{course.description}</p>
                    </div>
                  </div>

                  {/* Lista */}
                  <ul className="space-y-3 text-sm my-6">
                    {course.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-muted-foreground">
                        <span className="block w-1.5 h-1.5 rounded-full bg-primary/80" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Botão */}
                  <Button
                    variant="ghost"
                    asChild
                    className="w-full justify-between group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    <Link href={course.href}>
                      Ver detalhes
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA antes do highlight */}
        <div className="text-center mb-20">
          <Button asChild size="lg" className="px-8 font-medium">
            <Link href="/cursos">Ver todos os cursos</Link>
          </Button>
        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4">
                <highlight.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{highlight.title}</h3>
              <p className="text-muted-foreground">{highlight.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
