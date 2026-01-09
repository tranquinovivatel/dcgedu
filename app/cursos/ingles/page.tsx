import { CourseDetail } from "@/components//course-detail"

const englishCourse = {
  title: "Cursos de Inglês",
  subtitle: "Do básico ao avançado, para todas as idades",
  description:
    "Os nossos cursos de Inglês utilizam a metodologia CLIL (Content and Language Integrated Learning), onde disciplinas como artes, música e ciência são ministradas através da língua inglesa. Como representantes oficiais da Kaplan em Angola, oferecemos certificação internacional reconhecida mundialmente.",
  image: "/english-language-classroom-students-learning-moder.jpg",
  color: "primary",
  levels: [
    {
      name: "Inglês para Crianças (6-12 anos)",
      description:
        "Programa lúdico e interactivo onde as crianças aprendem inglês através de jogos, músicas e actividades criativas.",
      duration: "12 meses",
      schedule: "2x por semana, 1h30 cada",
      price: "Sob consulta",
    },
    {
      name: "Inglês para Adolescentes (13-17 anos)",
      description: "Curso dinâmico focado em comunicação, preparação académica e temas relevantes para jovens.",
      duration: "12 meses",
      schedule: "3x por semana, 1h30 cada",
      price: "Sob consulta",
    },
    {
      name: "Inglês Geral (Adultos)",
      description: "Programa completo do A1 ao C2, desenvolvendo todas as competências linguísticas.",
      duration: "6-12 meses por nível",
      schedule: "2-3x por semana, 2h cada",
      price: "Sob consulta",
    },
    {
      name: "Business English",
      description: "Inglês especializado para contextos profissionais: reuniões, apresentações, negociações e e-mails.",
      duration: "6 meses",
      schedule: "2x por semana, 2h cada",
      price: "Sob consulta",
    },
    {
      name: "Preparação IELTS/TOEFL",
      description: "Preparação intensiva com simulados, técnicas de exame e material oficial.",
      duration: "3-6 meses",
      schedule: "3x por semana, 2h cada",
      price: "Sob consulta",
    },
  ],
  benefits: [
    "Metodologia CLIL - aprendizagem interdisciplinar",
    "Professores nativos e certificados",
    "Certificação internacional Kaplan",
    "Turmas reduzidas (máx. 12 alunos)",
    "Material didáctico incluído",
    "Aulas presenciais e online",
    "Acompanhamento personalizado",
    "Ambiente imersivo",
  ],
}

export default function EnglishCoursePage() {
  return (
    <main className="min-h-screen">
      <CourseDetail course={englishCourse} />
    </main>
  )
}
