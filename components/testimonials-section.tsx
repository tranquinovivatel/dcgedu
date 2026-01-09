"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    content:
      "A metodologia CLIL da 7Smile transformou completamente a forma como aprendo inglês. Agora consigo pensar em inglês naturalmente.",
    author: "Maria Santos",
    role: "Estudante de Inglês Avançado",
    image: "/african-woman-professional-portrait.png",
  },
  {
    content:
      "Graças ao certificado Kaplan que obtive na 7Smile, consegui uma bolsa de estudos para estudar na Alemanha.",
    author: "João Fernandes",
    role: "Estudante de Alemão",
    image: "/african-man-young-professional-portrait.jpg",
  },
  {
    content:
      "Os professores são extremamente dedicados e as aulas online têm a mesma qualidade das presenciais. Recomendo!",
    author: "Ana Luísa",
    role: "Estudante de Business English",
    image: "/african-woman-business-professional-portrait.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Testemunhos</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-serif font-bold text-foreground">
            O que dizem os nossos estudantes
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg">
                <CardContent className="p-8">
                  <Quote className="h-10 w-10 text-primary/20 mb-4" />
                  <p className="text-foreground leading-relaxed mb-6">
                    {'"'}
                    {testimonial.content}
                    {'"'}
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
