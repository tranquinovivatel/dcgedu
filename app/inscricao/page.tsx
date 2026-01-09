"use client"

import { useState } from "react"
import {
  User,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
} from "lucide-react"

export default function Inscricao7Smile() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const form = new FormData(e.target as HTMLFormElement)
    const newErrors: Record<string, string> = {}

    // Validação dos campos obrigatórios
    if (!form.get("firstName")) newErrors.firstName = "Obrigatório"
    if (!form.get("lastName")) newErrors.lastName = "Obrigatório"
    if (!form.get("email")) newErrors.email = "Obrigatório"
    if (!form.get("phone")) newErrors.phone = "Obrigatório"
    if (!form.get("age")) newErrors.age = "Obrigatório"
    if (!form.get("language")) newErrors.language = "Obrigatório"
    if (!form.get("objective")) newErrors.objective = "Obrigatório"
    if (!form.get("mode")) newErrors.mode = "Obrigatório"

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  // ✅ Feedback de sucesso
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-lg w-full bg-white shadow-xl rounded-3xl p-10 text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold mb-3">Inscrição Recebida!</h2>
          <p className="text-slate-600 mb-6">
            A sua inscrição foi adicionada à lista de espera. Um assistente entrará em contacto dentro de 48 horas.
          </p>

          <div className="bg-slate-50 rounded-xl p-5 text-left text-sm text-slate-600 mb-6">
            <p>Próximos passos:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Email de confirmação</li>
              <li>Contato por um assistente</li>
              <li>Teste de nivelamento</li>
              <li>Definição do programa ideal</li>
            </ul>
          </div>

          <button
            onClick={() => setSubmitted(false)}
            className="w-full bg-7smile-blue-dark hover:bg-7smile-orange text-white py-3 rounded-xl font-semibold"
          >
            Voltar ao formulário
          </button>
        </div>
      </div>
    )
  }

  const inputClass = (field: string) =>
    `w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 transition-all shadow-sm ${
      errors[field]
        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
        : "border-slate-200 focus:border-7smile-blue-light focus:ring-7smile-blue-light/20"
    }`

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-20">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl w-full bg-white shadow-xl rounded-3xl p-10 space-y-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-7smile-blue-light text-white flex items-center justify-center">
            <GraduationCap />
          </div>
          <h1 className="text-3xl font-bold">Inscreva-se na 7Smile</h1>
        </div>

        {/* --- Informações Pessoais --- */}
        <section className="space-y-4">
          <h3 className="font-semibold text-lg">Informações Pessoais</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Field name="firstName" label="Nome" placeholder="Seu nome" Icon={User} error={errors.firstName} />
            <Field name="lastName" label="Apelido" placeholder="Seu apelido" Icon={User} error={errors.lastName} />
            <Field name="email" label="Email" placeholder="email@exemplo.com" type="email" Icon={Mail} error={errors.email} />
            <Field name="phone" label="Telefone" placeholder="+244 900 000 000" Icon={Phone} error={errors.phone} />
          </div>
          <div className="mt-4">
            <Select
              name="age"
              label="Faixa Etária"
              error={errors.age}
              options={[
                "6-12 anos (Criança)",
                "13-17 anos (Adolescente)",
                "18-25 anos",
                "26-35 anos",
                "36-50 anos",
                "50+ anos",
              ]}
            />
          </div>
        </section>

        {/* --- Interesse de Curso --- */}
        <section className="space-y-4">
          <h3 className="font-semibold text-lg">Interesse de Curso</h3>

          <Select
            name="language"
            label="Língua de Interesse"
            error={errors.language}
            options={["Inglês", "Alemão", "Ambos"]}
          />

          <Select
            name="level"
            label="Nível Actual (opcional)"
            options={["Iniciante (A0)", "Básico (A1-A2)", "Intermédio (B1-B2)", "Avançado (C1-C2)", "Não sei"]}
          />

          <Select
            name="objective"
            label="Objectivo"
            error={errors.objective}
            options={[
              "Comunicação geral",
              "Uso profissional",
              "Estudar no exterior",
              "Obter certificação",
              "Viagens",
              "Outro",
            ]}
          />

          <Select
            name="mode"
            label="Modalidade"
            error={errors.mode}
            options={["Presencial", "Online", "Híbrido"]}
          />
        </section>

        {/* --- Disponibilidade --- */}
        <section className="space-y-4">
          <h3 className="font-semibold text-lg">Disponibilidade</h3>
          <Select
            name="availability"
            label="Melhor Período"
            options={["Manhã", "Tarde", "Noite", "Sábado"]}
          />
        </section>

        {/* --- Observações --- */}
        <section className="space-y-2">
          <h3 className="font-semibold text-lg">Observações</h3>
          <textarea
            name="notes"
            rows={4}
            className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-7smile-blue-light"
            placeholder="Alguma observação ou dúvida?"
          />
        </section>

        <div className="text-xs text-slate-500 bg-slate-100 rounded-xl p-3">
          Ao submeter este formulário, concorda em ser contactado pela equipa da 7Smile.
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`group flex w-full items-center justify-center gap-2 rounded-full py-4 text-lg font-bold text-white shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-7smile-orange/60 ${
            isSubmitting
              ? "cursor-not-allowed bg-gray-400 shadow-none"
              : "bg-7smile-blue-dark hover:bg-7smile-orange active:scale-[0.98]"
          }`}
        >
          {isSubmitting && <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          Submeter Inscrição
          <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </div>
  )
}

// ----- Componentes Reutilizáveis -----
function Field({ name, label, placeholder, Icon, type = "text", error }: any) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      <div className="flex items-center border rounded-xl px-3">
        {Icon && <Icon className="w-4 h-4 text-slate-400 mr-2" />}
        <input name={name} placeholder={placeholder} type={type} className="w-full py-3 outline-none" />
      </div>
      {error && <Error msg={error} />}
    </div>
  )
}

function Select({ name, label, options, error }: any) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      <select name={name} className="w-full border rounded-xl px-3 py-3 outline-none focus:outline-none focus:ring-2 focus:ring-7smile-blue-light">
        <option value="">Selecione...</option>
        {options.map((o: string) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {error && <Error msg={error} />}
    </div>
  )
}

function Error({ msg }: { msg: string }) {
  return (
    <div className="flex items-center gap-1 text-red-600 text-xs mt-1">
      <AlertCircle className="w-3 h-3" /> {msg}
    </div>
  )
}
