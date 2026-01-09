import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <h1 className="text-6xl md:text-7xl font-extrabold text-7smile-blue-dark mb-6">404</h1>
      <p className="mb-4 text-xl md:text-2xl font-semibold text-slate-700">
        Página não encontrada
      </p>
      <p className="mb-8 text-slate-500 max-w-md">
        A página que você está tentando acessar não existe ou foi movida. Mas não se preocupe, ainda pode voltar ao início.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-7smile-orange px-8 py-4 text-white font-bold transition-all hover:bg-7smile-blue-dark hover:text-white"
      >
        Voltar para Início
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  )
}
