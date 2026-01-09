"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowRight, CheckCircle, Clock, Calendar, Banknote } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CourseLevel {
  name: string
  description: string
  duration: string
  schedule: string
  price: string
}

interface CourseDetailProps {
  course: {
    title: string
    subtitle: string
    description: string
    image: string
    color: string
    levels: CourseLevel[]
    benefits: string[]
  }
}

export function CourseDetail({ course }: CourseDetailProps) {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span
                className={cn(
                  "text-sm font-medium uppercase tracking-wider",
                  course.color === "primary" ? "text-primary" : "text-accent",
                )}
              >
                {course.title}
              </span>
              <h1 className="mt-4 text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
                {course.subtitle}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{course.description}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className={cn(
                    course.color === "primary"
                      ? "bg-primary hover:bg-primary/90"
                      : "bg-accent hover:bg-accent/90 text-accent-foreground",
                  )}
                >
                  <Link href="/inscricao">
                    Inscrever-se
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contacto">Fale Connosco</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Levels */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif font-bold text-foreground">Níveis e Programas</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Escolha o programa que melhor se adapta às suas necessidades e objectivos
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {course.levels.map((level, index) => (
              <motion.div
                key={level.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <AccordionItem value={level.name} className="bg-card border-0 shadow-md rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-secondary/50">
                    <span className="text-lg font-semibold text-foreground">{level.name}</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-muted-foreground mb-6">{level.description}</p>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Duração</div>
                          <div className="font-medium text-foreground">{level.duration}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Horário</div>
                          <div className="font-medium text-foreground">{level.schedule}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Banknote className="h-5 w-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Investimento</div>
                          <div className="font-medium text-foreground">{level.price}</div>
                        </div>
                      </div>
                    </div>
                    <Button asChild className="mt-6 bg-transparent" variant="outline">
                      <Link href="/inscricao">
                        Inscrever neste curso
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-serif font-bold text-foreground mb-8">O que está incluído</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {course.benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      className={cn(
                        "h-5 w-5 shrink-0 mt-0.5",
                        course.color === "primary" ? "text-primary" : "text-accent",
                      )}
                    />
                    <span className="text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className={cn("border-0 shadow-xl", course.color === "primary" ? "bg-primary" : "bg-accent")}>
                <CardContent className="p-8 text-primary-foreground">
                  <h3 className="text-2xl font-serif font-bold mb-4">Pronto para começar?</h3>
                  <p className="opacity-90 mb-6">
                    Inscreva-se na nossa lista de espera e um dos nossos assistentes entrará em contacto para ajudá-lo a
                    escolher o melhor programa.
                  </p>
                  <Button asChild size="lg" className="w-full bg-background text-foreground hover:bg-background/90">
                    <Link href="/inscricao">
                      Inscrever-se Agora
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
