import { CourseDetail } from "@/components//course-detail"

const germanCourse = {
  title: "Cursos de Alemão",
  subtitle: "A porta para oportunidades na Europa",
  description:
    "Os nossos cursos de Alemão preparam-no para comunicar com confiança em contextos pessoais, académicos e profissionais. Com metodologia eficiente e professores qualificados, oferecemos preparação para certificações internacionais como o TestDaF e certificados Goethe.",
  image: "/german-language-classroom-students-learning-modern.jpg",
  color: "accent",
  levels: [
    {
      name: "Alemão Iniciante (A1-A2)",
      description: "Fundamentos da língua alemã: vocabulário essencial, gramática básica e situações quotidianas.",
      duration: "12 meses",
      schedule: "2x por semana, 2h cada",
      price: "Sob consulta",
    },
    {
      name: "Alemão Intermédio (B1-B2)",
      description: "Desenvolvimento da fluência para comunicação em contextos variados e textos mais complexos.",
      duration: "12 meses",
      schedule: "3x por semana, 2h cada",
      price: "Sob consulta",
    },
    {
      name: "Alemão Avançado (C1-C2)",
      description: "Domínio avançado da língua para contextos académicos e profissionais exigentes.",
      duration: "12 meses",
      schedule: "3x por semana, 2h cada",
      price: "Sob consulta",
    },
    {
      name: "Alemão para Negócios",
      description: "Alemão especializado para o ambiente empresarial e corporativo.",
      duration: "6 meses",
      schedule: "2x por semana, 2h cada",
      price: "Sob consulta",
    },
    {
      name: "Preparação TestDaF",
      description: "Preparação intensiva para o exame TestDaF, requisito para universidades alemãs.",
      duration: "6 meses",
      schedule: "3x por semana, 2h cada",
      price: "Sob consulta",
    },
  ],
  benefits: [
    "Preparação para certificações Goethe e TestDaF",
    "Professores qualificados e experientes",
    "Material didáctico actualizado",
    "Turmas reduzidas para máxima atenção",
    "Foco em comunicação prática",
    "Aulas presenciais e online",
    "Orientação para estudos na Alemanha",
    "Cultura e costumes alemães incluídos",
  ],
}

export default function GermanCoursePage() {
  return (
    <main className="min-h-screen">
      <CourseDetail course={germanCourse} />
    </main>
  )
}
