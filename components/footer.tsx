import Link from "next/link"
import Image from "next/image"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Linkedin,
  Facebook,
  Instagram,
  Building2,
  Globe,
} from "lucide-react"

const footerLinks = {
  grupo: [
    { name: "Sobre a DCG EDU", href: "/sobre" },
    { name: "Modelo de Gestão", href: "/gestao" },
    { name: "Expansão de Filiais", href: "/expansao" },
    { name: "Equipa", href: "/sobre" },
  ],
  empresas: [
    { name: "Vivatel", href: "/vivatel" },
    { name: "7Smiles", href: "/7smiles" },
  ],
  recursos: [
    { name: "Notícias", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Política de Privacidade", href: "#" },
    { name: "Termos & Condições", href: "#" },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">

        {/* Main Grid */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 mb-16">

          {/* Brand */}
          <div>
            <Image
              src="/logodcg-edu.png"
              alt="DCG EDU"
              width={150}
              height={60}
              className="mb-6 brightness-0 invert"
            />

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              A <strong className="text-white">DCG EDU</strong> atua como holding estratégica,
              especializada na representação, gestão e expansão de filiais
              nas áreas de educação e tecnologia em Angola.
            </p>

            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <span>Luanda, Angola</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-400 shrink-0" />
                <span>+244 938 220 940</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-400 shrink-0" />
                <span>falecom@dcgedu.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-blue-400 shrink-0" />
                <span>Seg - Sex: 8h - 18h</span>
              </div>
            </div>
          </div>

          {/* Grupo */}
          <div>
            <h3 className="text-lg font-bold mb-6">DCG EDU</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              {footerLinks.grupo.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresas */}
          <div>
            <h3 className="text-lg font-bold mb-6">Empresas do Grupo</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-indigo-400" />
                <Link href="/vivatel" className="hover:text-white transition-colors">
                  Vivatel – Soluções Tecnológicas
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-orange-400" />
                <Link href="/7smiles" className="hover:text-white transition-colors">
                  7Smiles – Centros de Línguas
                </Link>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h3 className="text-lg font-bold mb-6">Recursos</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              {footerLinks.recursos.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social + Partner */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="text-sm text-slate-400">
            DCG EDU — Holding Educacional & Tecnológica
          </div>

          <div className="flex gap-4">
            <Link
              href="#"
              className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-500 transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link
              href="#"
              className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-500 transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </Link>
            <Link
              href="#"
              className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-500 transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 mt-8 border-t border-white/5 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} DCG EDU. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}

