import Link from "next/link"
import { ArrowRight, AlertTriangle } from "lucide-react"

interface ErrorPageProps {
  code?: number
  title?: string
  message?: string
  icon?: React.ReactNode
}

export default function ErrorPage({
  code = 404,
  title = "Página não encontrada",
  message = "A página que você procura não está disponível.",
  icon
}: ErrorPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <div className="mb-6 text-7smile-orange">
        {icon || <AlertTriangle className="h-20 w-20" />}
      </div>
      <h1 className="text-5xl md:text-6xl font-extrabold text-7smile-blue-dark mb-4">{code}</h1>
      <p className="mb-2 text-xl font-semibold text-slate-700">{title}</p>
      <p className="mb-8 text-slate-500 max-w-md">{message}</p>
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
