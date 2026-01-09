"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Clock, Users, Award } from "lucide-react"
import { motion } from "framer-motion"

const allCourses = [
  {
    id: "ingles-criancas",
    category: "Inglês",
    title: "Inglês para Crianças",
    description: "Programa divertido e interactivo para crianças dos 6 aos 12 anos aprenderem inglês de forma natural.",
    duration: "12 meses",
    classSize: "8-10 alunos",
    certification: "Certificado 7Smile",
    href: "/cursos/ingles",
    featured: false,
  },
  {
    id: "ingles-adolescentes",
    category: "Inglês",
    title: "Inglês para Adolescentes",
    description: "Curso dinâmico para jovens dos 13 aos 17 anos, preparando-os para o futuro académico e profissional.",
    duration: "12 meses",
    classSize: "10-12 alunos",
    certification: "Certificado 7Smile",
    href: "/cursos/ingles",
    featured: false,
  },
  {
    id: "ingles-adultos",
    category: "Inglês",
    title: "Inglês para Adultos",
    description: "Programa completo para adultos, do básico ao avançado, com foco em comunicação efectiva.",
    duration: "6-12 meses",
    classSize: "10-12 alunos",
    certification: "Certificado Kaplan",
    href: "/cursos/ingles",
    featured: true,
  },
  {
    id: "business-english",
    category: "Inglês",
    title: "Business English",
    description: "Curso especializado para profissionais que precisam de inglês no ambiente corporativo.",
    duration: "6 meses",
    classSize: "8-10 alunos",
    certification: "Certificado Kaplan",
    href: "/cursos/ingles",
    featured: true,
  },
  {
    id: "preparacao-ielts",
    category: "Inglês",
    title: "Preparação IELTS/TOEFL",
    description: "Preparação intensiva para exames internacionais com simulados e técnicas de estudo.",
    duration: "3-6 meses",
    classSize: "6-8 alunos",
    certification: "IELTS/TOEFL",
    href: "/cursos/ingles",
    featured: true,
  },
  {
    id: "alemao-iniciante",
    category: "Alemão",
    title: "Alemão Iniciante (A1-A2)",
    description: "Introdução à língua alemã para quem está a começar a sua jornada linguística.",
    duration: "12 meses",
    classSize: "8-10 alunos",
    certification: "Certificado 7Smile",
    href: "/cursos/alemao",
    featured: false,
  },
  {
    id: "alemao-intermediario",
    category: "Alemão",
    title: "Alemão Intermédio (B1-B2)",
    description: "Aprofundamento da língua alemã para comunicação fluente em contextos variados.",
    duration: "12 meses",
    classSize: "8-10 alunos",
    certification: "Certificado Goethe",
    href: "/cursos/alemao",
    featured: false,
  },
  {
    id: "preparacao-testdaf",
    category: "Alemão",
    title: "Preparação TestDaF",
    description: "Preparação específica para o exame TestDaF, requisito para universidades alemãs.",
    duration: "6 meses",
    classSize: "6-8 alunos",
    certification: "TestDaF",
    href: "/cursos/alemao",
    featured: true,
  },
]

export function AllCourses() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="h-full border-0 shadow-md hover:shadow-lg transition-all group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant={course.category === "Inglês" ? "default" : "secondary"}>{course.category}</Badge>
                    {course.featured && (
                      <Badge variant="outline" className="text-accent border-accent">
                        Popular
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-2">{course.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-grow">{course.description}</p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{course.classSize}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Award className="h-4 w-4" />
                      <span>{course.certification}</span>
                    </div>
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors bg-transparent"
                  >
                    <Link href={course.href}>
                      Ver Detalhes
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
