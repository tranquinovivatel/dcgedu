import { notFound } from "next/navigation"
import { DEPARTMENTS } from "@/lib/constants"
import { CheckCircle2, Target, Trophy, Calendar, UsersIcon, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

type PageProps = {
  params: Promise<{
    id: string
  }>
}

export default async function DepartmentPage({ params }: PageProps) {
  const { id } = await params

  const department = DEPARTMENTS.find(
    (d) => d.id === id
  )

  if (!department) {
    notFound()
  }

  const Icon = department.icon

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Section */}
      <div className={`py-20 ${department.color} text-white`}>
        <div className="container mx-auto px-4">
          <Link
            href="/organigrama"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Voltar ao Organigrama
          </Link>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="bg-white/20 p-4 rounded-2xl">
              <Icon className="h-12 w-12" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{department.name}</h1>
              <p className="text-xl text-white/80 max-w-3xl">{department.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Responsibles */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-7smile-blue-dark mb-8 flex items-center gap-3">
                <UsersIcon className="h-6 w-6 text-7smile-orange" />
                Responsáveis do Departamento
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {department.responsibles.map((resp, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100"
                  >
                    <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-7smile-orange shrink-0">
                      <Image
                        src={resp.img || "/placeholder.svg"}
                        alt={resp.name}
                        width={64}
                        height={64}
                        className="object-cover h-full w-full"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{resp.name}</h4>
                      <p className="text-sm text-7smile-orange font-medium uppercase tracking-wider">{resp.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Content Tabs Mockup (Simplified for clarity) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Objectives */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-7smile-blue-dark mb-6 flex items-center gap-2">
                  <Target className="h-5 w-5 text-7smile-orange" />
                  Objectivos
                </h3>
                <ul className="space-y-4">
                  {department.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-slate-600">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Achievements */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-7smile-blue-dark mb-6 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-7smile-orange" />
                  Realizações
                </h3>
                <ul className="space-y-4">
                  {department.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-7smile-orange mt-2.5 shrink-0" />
                      <span className="text-slate-600">{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Plans */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-7smile-blue-dark mb-6 flex items-center gap-3">
                <Calendar className="h-6 w-6 text-7smile-orange" />
                Planos Futuros
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {department.plans.map((plan, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-xl border-l-4 border-7smile-orange">
                    <p className="text-slate-700 font-medium">{plan}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar - Members */}
          <div className="space-y-8">
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-7smile-blue-dark mb-6 flex items-center gap-3">
                <UsersIcon className="h-6 w-6 text-7smile-orange" />
                Membros Atuais
              </h2>
              <div className="space-y-4">
                {department.members.map((member, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{member.name}</p>
                      <p className="text-xs text-slate-500">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                <Link
                  href="/inscricao"
                  className="inline-block px-6 py-3 bg-blue-200 text-7smile-blue-dark hover:text-white rounded-full font-bold hover:bg-7smile-orange transition-colors w-full"
                >
                  Juntar-se a esta Área
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
