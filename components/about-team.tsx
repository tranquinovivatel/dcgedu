"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Linkedin } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const team = [
  {
    name: "Director Académico",
    role: "Coordenação Pedagógica",
    image: "/african-professional-man-educator-portrait.jpg",
    linkedin: "#",
  },
  {
    name: "Coordenador de Inglês",
    role: "Especialista CLIL",
    image: "/african-professional-woman-teacher-portrait.jpg",
    linkedin: "#",
  },
  {
    name: "Coordenador de Alemão",
    role: "Certificação TestDaF",
    image: "/african-professional-man-german-teacher-portrait.jpg",
    linkedin: "#",
  },
]

export function AboutTeam() {
  return (
    <section className="py-16 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">A Nossa Equipa</span>
          <h2 className="mt-4 text-3xl font-serif font-bold text-foreground">Profissionais dedicados ao seu sucesso</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A nossa equipa é composta por educadores apaixonados, com formação especializada e experiência internacional
            no ensino de línguas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-lg overflow-hidden group">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{member.role}</p>
                  <Link
                    href={member.linkedin}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
