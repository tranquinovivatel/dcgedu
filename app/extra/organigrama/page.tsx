import { ArrowRight, Shield, UserCheck, Briefcase } from "lucide-react";
import SuggestAreaForm from "@/components/layouts/SuggestAreaForm";
import Image from "next/image";
import Link from "next/link";
import {
  DIRECTOR,
  DEPARTMENTS,
  VICE_DIRECTOR,
  SECRETARY_GENERAL,
} from "@/lib/constants";

type Member = {
  name: string;
  role: string;
  img?: string;
};

type Department = {
  name: string;
  icon: any;
  color: string;
  description: string;
  members: Member[];
  id: string;
};

export default function Organigrama() {
  return (
    <div className="bg-slate-50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-7smile-blue-dark">
            Organigrama 2026
          </h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            A estrutura organizacional do NEMECC na Universidade Metodista de
            Angola, desenhada para a excelência e inovação.
          </p>
        </div>

        {/* Wrapper */}
        <div className="relative">
          {/* SVG CONECTOR */}
          <svg
            className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
          >
            {/* Assembleia → Director (curva) */}
            <path
              d="M 200 200 Q 350 120 500 180"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2"
              className="animate-draw"
            />

            {/* Conselho → Director (curva) */}
            <path
              d="M 800 200 Q 650 120 500 180"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2"
              className="animate-draw delay-100"
            />

            {/* Vice-Director → Director (arco esquerdo) */}
            <path
              d="M 380 420 
       C 360 360, 380 300, 500 190"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2"
              className="animate-draw delay-200"
            />

            {/* Secretário-Geral → Director (arco direito) */}
            <path
              d="M 620 420 
       C 640 360, 620 300, 500 190"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2"
              className="animate-draw delay-300"
            />
          </svg>

          {/* TOP LEVEL */}
          <div className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
              <UserCheck className="h-10 w-10 text-7smile-blue-dark mb-4" />
              <h3 className="font-bold text-lg">Assembleia Geral</h3>
              <p className="text-sm text-slate-500">Todos os membros</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative group">
                <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-7smile-orange shadow-2xl transition-transform group-hover:scale-105">
                  <Image
                    src={DIRECTOR.image || "/placeholder.svg"}
                    alt={DIRECTOR.name}
                    width={160}
                    height={160}
                    className="object-cover h-full w-full"
                  />
                </div>
                <div className="absolute -bottom-2 right-2 bg-7smile-orange text-white p-2 rounded-full shadow-lg">
                  <Shield className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-6 text-center">
                <Link
                  href={DIRECTOR.portfolio}
                  target="_blank"
                  className="text-2xl font-black text-7smile-blue-dark hover:text-7smile-orange transition-colors"
                >
                  {DIRECTOR.name}
                </Link>
                <p className="text-7smile-orange font-bold uppercase tracking-widest text-sm mt-1">
                  {DIRECTOR.role}
                </p>
                <p className="text-slate-400 text-xs mt-1">
                  {DIRECTOR.location}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
              <Briefcase className="h-10 w-10 text-7smile-blue-dark mb-4" />
              <h3 className="font-bold text-lg">Conselho Orientador</h3>
              <p className="text-sm text-slate-500">Docentes e ex-membros</p>
            </div>
          </div>

          {/* MIDDLE LEVEL */}
          <div className="mb-24 flex flex-col md:flex-row justify-center gap-8 relative z-10">
            <div className="w-full md:w-72 p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
              <h4 className="font-bold text-7smile-blue-dark text-lg">
                {VICE_DIRECTOR.role}
              </h4>
              <div className="mt-2 h-1 w-12 bg-7smile-orange mx-auto rounded-full" />
              <p className="mt-3 text-slate-600 font-medium">
                {VICE_DIRECTOR.name}
              </p>
            </div>

            <div className="w-full md:w-72 p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
              <h4 className="font-bold text-7smile-blue-dark text-lg">
                {SECRETARY_GENERAL.role}
              </h4>
              <div className="mt-2 h-1 w-12 bg-7smile-orange mx-auto rounded-full" />
              <p className="mt-3 text-slate-600 font-medium">
                {SECRETARY_GENERAL.name}
              </p>
            </div>
          </div>
        </div>

        {/* Departments Title */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-7smile-blue-dark mb-3">
            Departamentos
          </h2>
          <p className="mx-auto max-w-xl text-slate-600">
            Áreas estratégicas responsáveis pela execução, inovação e
            crescimento do NEMECC.
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.map((dept, i) => (
            <Link
              key={i}
              href={`/departamentos/${dept.id}`}
              className="flex flex-col group cursor-pointer relative"
            >
              <div
                className={`p-6 rounded-2xl ${dept.color} text-white shadow-lg transition-all group-hover:-translate-y-2 h-full flex flex-col relative overflow-hidden`}
              >
                {/* Ícone do departamento */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  {dept.icon && <dept.icon className="h-6 w-6" />}
                </div>

                {/* Título e descrição */}
                <h3 className="text-lg font-bold mb-2">{dept.name}</h3>
                <p className="text-white/70 text-sm mb-6 flex-grow">
                  {dept.description}
                </p>

                {/* Membros + seta */}
                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <div className="flex flex-col gap-2">
                    {dept.membersGroup.map((m, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-7smile-orange" />
                        <span className="text-xs font-medium">{m.name}</span>
                      </div>
                    ))}
                  </div>

                  {/* Ícone de seta verticalmente centralizado */}
                  <ArrowRight className="text-white opacity-50 w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:opacity-80" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

{/* Sugestão de Nova Área */}
<section className="bg-slate-100 py-16 mt-20">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl font-extrabold text-7smile-blue-dark mb-4">
      Sugira uma Nova Área
    </h2>
    <p className="text-slate-600 mb-8 max-w-xl mx-auto">
      Tem uma ideia para um novo departamento ou iniciativa dentro do NEMECC? 
      Compartilhe sua sugestão e ajude a moldar o futuro da nossa organização.
    </p>

    <SuggestAreaForm /> {/* <--- aqui vai o Client Component */}
  </div>
</section>

    </div>
  );
}
