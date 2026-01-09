"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const partners = [
  {
    imgSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Kaplan_International_Languages_Logo.png",
    href: "https://www.kaplaninternational.com/",
    alt: "Kaplan International",
  },
  {
    imgSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Menaul_School_Logo.jpg",
    href: "https://www.menaulschool.org/",
    alt: "Menaul School",
  },
  {
    imgSrc: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Pace_University_Logo.svg",
    href: "https://www.pace.edu/",
    alt: "Pace University",
  },
  {
    imgSrc: "https://deacollege.ca/wp-content/uploads/2024/05/6.2-e1716439429976-300x124.png",
    href: "https://deacollege.ca",
    alt: "DEA College",
  },
]

export function PartnersSection() {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Parceiros e Instituições
          </span>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-12">
          {partners.map((partner, index) => (
            <motion.a
              key={partner.href}
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-center h-24 px-10 bg-secondary rounded-xl hover:scale-105 transition-transform"
            >
              <Image
                src={partner.imgSrc}
                alt={partner.alt}
                width={160}
                height={80}
                className="object-contain max-h-16 w-auto"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
