"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CheckCircle, GraduationCap, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function EnrollmentForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="pt-32 pb-24 bg-background min-h-screen flex items-center">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-xl">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Inscrição Recebida!</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Obrigado pelo seu interesse na 7Smile. A sua inscrição foi adicionada à nossa lista de espera. Um dos
                  nossos assistentes entrará em contacto consigo em breve para dar seguimento ao processo.
                </p>
                <div className="bg-secondary/50 rounded-xl p-6 text-left mb-6">
                  <h3 className="font-semibold text-foreground mb-2">Próximos passos:</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">1.</span>
                      Receberá um email de confirmação
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">2.</span>
                      Um assistente contactará em até 48 horas
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">3.</span>
                      Agendaremos um teste de nivelamento
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">4.</span>
                      Definiremos juntos o melhor programa para si
                    </li>
                  </ul>
                </div>
                <Button asChild>
                  <a href="/">Voltar ao Início</a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="pt-32 pb-24 bg-background">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Inscreva-se na 7Smile
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Preencha o formulário abaixo para se juntar à nossa lista de espera. Um assistente entrará em contacto para
            ajudá-lo a escolher o melhor curso.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Info */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Informações Pessoais</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nome *</Label>
                      <Input id="firstName" placeholder="O seu nome" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Apelido *</Label>
                      <Input id="lastName" placeholder="O seu apelido" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" placeholder="seu.email@exemplo.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone *</Label>
                      <Input id="phone" type="tel" placeholder="+244 900 000 000" required />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="age">Faixa Etária *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione a faixa etária" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6-12">6-12 anos (Criança)</SelectItem>
                          <SelectItem value="13-17">13-17 anos (Adolescente)</SelectItem>
                          <SelectItem value="18-25">18-25 anos</SelectItem>
                          <SelectItem value="26-35">26-35 anos</SelectItem>
                          <SelectItem value="36-50">36-50 anos</SelectItem>
                          <SelectItem value="50+">Mais de 50 anos</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Course Interest */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Interesse de Curso</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Língua de Interesse *</Label>
                      <RadioGroup defaultValue="ingles" className="flex flex-wrap gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="ingles" id="ingles" />
                          <Label htmlFor="ingles" className="cursor-pointer">
                            Inglês
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="alemao" id="alemao" />
                          <Label htmlFor="alemao" className="cursor-pointer">
                            Alemão
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="ambos" id="ambos" />
                          <Label htmlFor="ambos" className="cursor-pointer">
                            Ambos
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="level">Nível Actual</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Qual o seu nível actual?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="iniciante">Iniciante (Nunca estudei)</SelectItem>
                          <SelectItem value="basico">Básico (A1-A2)</SelectItem>
                          <SelectItem value="intermediario">Intermédio (B1-B2)</SelectItem>
                          <SelectItem value="avancado">Avançado (C1-C2)</SelectItem>
                          <SelectItem value="nao-sei">Não sei</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="objective">Objectivo *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Qual o seu objectivo?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="comunicacao">Comunicação geral</SelectItem>
                          <SelectItem value="trabalho">Uso profissional</SelectItem>
                          <SelectItem value="estudos">Estudar no exterior</SelectItem>
                          <SelectItem value="certificacao">Obter certificação</SelectItem>
                          <SelectItem value="viagem">Viagens</SelectItem>
                          <SelectItem value="outro">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Modalidade Preferida *</Label>
                      <RadioGroup defaultValue="presencial" className="flex flex-wrap gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="presencial" id="presencial" />
                          <Label htmlFor="presencial" className="cursor-pointer">
                            Presencial
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="online" id="online" />
                          <Label htmlFor="online" className="cursor-pointer">
                            Online
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="hibrido" id="hibrido" />
                          <Label htmlFor="hibrido" className="cursor-pointer">
                            Híbrido
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Disponibilidade</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Melhor período para aulas</Label>
                      <RadioGroup defaultValue="tarde" className="flex flex-wrap gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="manha" id="manha" />
                          <Label htmlFor="manha" className="cursor-pointer">
                            Manhã
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="tarde" id="tarde" />
                          <Label htmlFor="tarde" className="cursor-pointer">
                            Tarde
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="noite" id="noite" />
                          <Label htmlFor="noite" className="cursor-pointer">
                            Noite
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="sabado" id="sabado" />
                          <Label htmlFor="sabado" className="cursor-pointer">
                            Sábado
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Informações Adicionais</h3>
                  <div className="space-y-2">
                    <Label htmlFor="message">Observações</Label>
                    <Textarea
                      id="message"
                      placeholder="Tem alguma questão ou informação adicional que gostaria de partilhar?"
                      rows={4}
                    />
                  </div>
                </div>

                <div className="bg-secondary/50 rounded-xl p-4 text-sm text-muted-foreground">
                  Ao submeter este formulário, concorda em ser contactado pela equipa da 7Smile para dar seguimento ao
                  seu interesse nos nossos cursos.
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                  Submeter Inscrição
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
