"use client"

import Link from "next/link"
import Image from "next/image"

const partners = [
  {
    name: "Vivatel",
    description:
      "Empresa focada em solucionar problemas tecnológicos, oferecendo soluções inovadoras em conectividade, sistemas e infraestrutura digital.",
    href: "/vivatel",
    image: "/vivatel-card.jpg",
    color: "from-blue-600/20 to-blue-400/10",
  },
  {
    name: "7Smiles",
    description:
      "A maior rede de centros de línguas de Angola, referência no ensino de Inglês e Alemão com certificação internacional.",
    href: "/7smiles",
    image: "/7smiles-card.jpg",
    color: "from-orange-500/20 to-orange-400/10",
  },
]

export default function PartnersSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Empresas do Grupo DCG EDU
          </h2>

          <p className="mt-4 md:mt-0 max-w-xl text-muted-foreground">
            Conheça as empresas representadas e geridas pela DCG EDU nas áreas
            de tecnologia e educação.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-2">
          {partners.map((partner) => (
            <Link
              key={partner.name}
              href={partner.href}
              className="group relative overflow-hidden rounded-3xl border border-border bg-white shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Background image */}
              <div className="relative h-64 w-full">
                <Image
                  src={partner.image}
                  alt={partner.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${partner.color} backdrop-blur-[1px]`}
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                  {partner.name}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {partner.description}
                </p>

                <span className="inline-flex items-center font-semibold text-primary group-hover:tracking-wide transition-all">
                  Aceder ao site →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
