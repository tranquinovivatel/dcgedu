import { Zap, Calculator, Megaphone, Link2, Code, Users, BookOpen, Compass } from "lucide-react"

const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1; // Janeiro = 0

let status = "";

if (year < 2026 || (year === 2026 && month <= 6)) {
  status = "Estudante do 4º ano de Engenharia Mecatrónica";
} else if ((year === 2026 && month > 6) || (year === 2027 && month <= 6)) {
  status = "Finalista do 5º ano de Engenharia Mecatrónica";
} else {
  status = "Engenheiro Mecatrónico Licenciado";
}

export const DIRECTOR = {
  name: "Evandro Ferreira",
  role: "Director-Geral",
  location: "Universidade Metodista de Angola",
  portfolio: "https://evandroferreira.vercel.app",
  image: "/images/director.png",
  quote:
    "O NEMECC não é apenas um grupo de estudo, é uma incubadora de talentos onde a teoria encontra a prática para resolver os desafios industriais de hoje e de amanhã.",
  status: status,
};

export const VICE_DIRECTOR = {
  name: "Márcia José",
  role: "Vice-Director",
}

export const SECRETARY_GENERAL = {
  name: "A definir",
  role: "Secretário-Geral",
}

export const DEPARTMENTS = [
  {
    id: "pesquisa-desenvolvimento",
    name: "Departamento de Pesquisa e Desenvolvimento",
    icon: Zap,
    color: "bg-blue-900",
    description: "Foco em inovação técnica e projetos científicos de vanguarda.",
    responsibles: [
      { name: "A definir", role: "Coordenador Principal", img: "/diverse-person-portrait.png" },
      { name: "A definir", role: "Secretária de P&D", img: "/diverse-person-portrait.png" },
    ],
    objectives: [
      "Fomentar a produção científica no curso de Mecatrónica",
      "Desenvolver protótipos funcionais para competições nacionais",
      "Publicar artigos em conferências de engenharia",
    ],
    achievements: ["Desenvolvimento do Protótipo Rover N1", "Primeiro lugar na Feira Tecnológica Metodista 2025"],
    plans: ["Lançamento do laboratório de IoT", "Workshop de Escrita Científica em Março"],
    membersGroup: [{ name: "Secretários de P&D", role: "Coordenação" }],
    members: [
      { name: "A recrutar", role: "Investigadora Júnior" },
      { name: "A recrutar", role: "Desenvolvedor de Hardware" },
      { name: "A recrutar", role: "Especialista em Software" },
    ],
  },
  {
    id: "administracao-financas",
    name: "Departamento de Administração e Finanças",
    icon: Calculator,
    color: "bg-blue-800",
    description: "Gestão de recursos e planeamento estratégico do núcleo.",
    responsibles: [
      { name: "A definir", role: "Gestor Financeiro", img: "/diverse-person-portrait.png" },
      { name: "A definir", role: "Administradora", img: "/diverse-person-portrait.png" },
    ],
    objectives: [
      "Otimizar a alocação de recursos do núcleo",
      "Assegurar a transparência nas contas institucionais",
      "Captar fundos para projetos de grande escala",
    ],
    achievements: [
      "Implementação do novo sistema de tesouraria digital",
      "Aumento de 30% no orçamento através de parcerias",
    ],
    plans: ["Auditoria anual em Abril", "Renovação das quotas de membros"],
    membersGroup: [{ name: "Secretários Administrativos", role: "Gestão" }],
    members: [
      { name: "A recrutar", role: "Analista de Dados" },
      { name: "A recrutar", role: "Tesoureira" },
    ],
  },
  {
    id: "comunicacao-imagem",
    name: "Departamento de Comunicação e Imagem",
    icon: Megaphone,
    color: "bg-blue-700",
    description: "Divulgação, redes sociais e identidade visual do NEMECC.",
    responsibles: [
      { name: "A definir", role: "Gestor de Marca", img: "/diverse-person-portrait.png" },
      { name: "A definir", role: "Social Media Manager", img: "/diverse-person-portrait.png" },
    ],
    objectives: [
      "Elevar a visibilidade do NEMECC nas redes digitais",
      "Padronizar a identidade visual de todos os documentos",
      "Gerir o portal de notícias do núcleo",
    ],
    achievements: ["Crescimento de 200% no LinkedIn oficial", "Criação do novo manual de identidade visual"],
    plans: ["Lançamento da Revista Digital NEMECC", "Campanha de recrutamento Jan/2026"],
    membersGroup: [{ name: "Secretários de Imagem", role: "Design & Social Media" }],
    members: [
      { name: "A recrutar", role: "Designer Gráfico" },
      { name: "A recrutar", role: "Copywriter" },
    ],
  },
  {
    id: "extensao-parcerias",
    name: "Departamento de Extensão e Parcerias",
    icon: Link2,
    color: "bg-blue-600",
    description: "Relações externas com empresas e outras instituições académicas.",
    responsibles: [
      { name: "A definir", role: "Coordenador de Parcerias", img: "/diverse-person-portrait.png" },
      { name: "A definir", role: "Relações Institucionais", img: "/diverse-person-portrait.png" },
    ],
    objectives: [
      "Estabelecer protocolos com o setor industrial",
      "Organizar visitas de estudo a fábricas e centros de tech",
      "Integrar o núcleo em redes internacionais de engenharia",
    ],
    achievements: ["Parceria com a Empresa Nacional de Eletricidade", "Acordo de estágio para 5 membros em 2025"],
    plans: ["Conferência de Parcerias em Maio", "Visita à Refinaria de Luanda"],
    membersGroup: [{ name: "Secretários de Parcerias", role: "Networking" }],
    members: [
      { name: "A recrutar", role: "Embaixador de Parcerias" },
      { name: "A recrutar", role: "Gestora de Eventos" },
    ],
  },
  {
    id: "tecnologia-infraestrutura",
    name: "Departamento de Tecnologia e Infraestrutura",
    icon: Code,
    color: "bg-blue-500",
    description: "Manutenção de laboratórios, ferramentas digitais e suporte técnico.",
    responsibles: [
      { name: "A definir", role: "Líder de Infraestrutura", img: "/diverse-person-portrait.png" },
      { name: "A definir", role: "Engenheiro de Sistemas", img: "/diverse-person-portrait.png" },
    ],
    objectives: [
      "Manter os servidores e website sempre operacionais",
      "Equipar os laboratórios com tecnologia de ponta",
      "Prestar suporte técnico a todos os departamentos",
    ],
    achievements: ["Migração total para a Cloud em 2025", "Recuperação de 15 bancadas de robótica"],
    plans: ["Instalação de rede 5G dedicada", "Workshop de Impressão 3D"],
    membersGroup: [{ name: "Secretários de Tech", role: "Sistemas & Hardware" }],
    members: [
      { name: "A recrutar", role: "Admin de Sistemas" },
      { name: "A recrutar", role: "Técnica de Hardware" },
    ],
  },
  {
    id: "integracao-multidisciplinar",
    name: "Departamento de Integração Multidisciplinar",
    icon: Users,
    color: "bg-orange-600",
    description: "Colaboração com estudantes de outros cursos e áreas do saber.",
    responsibles: [
      { name: "A definir", role: "Gestor de Integração", img: "/diverse-person-portrait.png" },
      { name: "A definir", role: "Coordenadora Académica", img: "/diverse-person-portrait.png" },
    ],
    objectives: [
      "Unir a Engenharia com outras áreas (Direito, Gestão, etc)",
      "Criar projetos híbridos de impacto social",
      "Promover a diversidade de pensamento no núcleo",
    ],
    achievements: ["Projeto 'Direito e Robótica' (Legislação AI)", "Primeiro hackathon aberto a todos os cursos"],
    plans: ["Semana de Integração em Junho", "Concurso de Projetos Híbridos"],
    membersGroup: [{ name: "Representantes", role: "Pontes Académicas" }],
    members: [
      { name: "A recrutar", role: "Representante de Gestão" },
      { name: "A recrutar", role: "Representante de Arquitetura" },
    ],
  },
  {
    id: "suporte-academico",
    name: "Departamento de Suporte Académico",
    icon: BookOpen,
    color: "bg-slate-800",
    description: "Apoio ao estudante e organização de grupos de estudo.",
    responsibles: [
      { name: "A definir", role: "Coordenador Pedagógico", img: "/diverse-person-portrait.png" },
      { name: "A definir", role: "Líder de Mentoria", img: "/diverse-person-portrait.png" },
    ],
    objectives: [
      "Reduzir a taxa de reprovação em cadeiras críticas",
      "Organizar monitorias semanais de Cálculo e Física",
      "Criar um repositório de exames e sebentas",
    ],
    achievements: ["Aprovação de 90% dos alunos mentorados", "Criação da Biblioteca Digital NEMECC"],
    plans: ["Maratona de Estudos para Exames", "Programa de Apadrinhamento de Caloiros"],
    membersGroup: [{ name: "Secretários de Suporte", role: "Mentoria" }],
    members: [
      { name: "A recrutar", role: "Mentor de Cálculo" },
      { name: "A recrutar", role: "Mentora de Programação" },
    ],
  },
]

export const EVENTS = [
  {
    id: "jornadas-mecatronica-1",
    title: "I Jornadas de Mecatrónica",
    date: "2026-02-15",
    type: "Evento",
    status: "upcoming",
    description:
      "Um dia dedicado a palestras e demonstrações técnicas sobre o estado da arte na mecatrónica em Angola.",
    image: "/images/jornada.jpg",
    location: "Auditório Principal - Universidade Metodista",
  },
  {
    id: "workshop-arduino-adv",
    title: "Workshop: Arduino Avançado",
    date: "2026-03-02",
    type: "Formação",
    status: "upcoming",
    description: "Aprenda técnicas avançadas de controlo PID e integração com RTOS em microcontroladores AVR.",
    image: "/images/default.png",
    location: "Laboratório de Robótica",
  },
  {
    id: "start-mecatronica-2025",
    title: "Start Mecatrónica 2025",
    date: "2025-11-20",
    type: "Workshop",
    status: "past",
    description: "Workshop de introdução à mecatrónica e robótica.",
    image: "/images/start-mecatronica-2025.jpg",
    location: "Campus Metodista",
  },
]

// Blog separado
export const BLOG = [
  {
    title: "O Futuro da Robótica em Angola",
    date: "Blog",
    type: "Artigo",
    image: "/images/start-mecatronica-2025.jpg",
  },
];

export const TESTIMONIALS = [
  {
    name: "Hélio Fecayamale",
    role: "Ex-Membro NEMECC",
    quote: "Participar no NEMECC transformou a minha visão sobre mecatrónica e abriu portas para projetos internacionais.",
  },
  {
    name: "Miala António",
    role: "Investigador Junior",
    quote: "Os projetos do núcleo são desafiadores e estimulam a criatividade técnica de todos os membros.",
  },
  {
    name: "Luísa Máquina",
    role: "Ex-Membro NEMECC",
    quote: "Aqui encontrei uma comunidade de aprendizagem colaborativa que realmente faz a diferença no desenvolvimento profissional.",
  },
]

export const PARTNERS = [
  { name: "Universidade de Angola", logo: "/partners/universidade-angola.png" },
  { name: "Robotics Lab", logo: "/partners/robotics-lab.png" },
  { name: "Tech Innovators", logo: "/partners/tech-innovators.png" },
  { name: "Engenharia Mecatrónica Co.", logo: "/partners/em-co.png" },
]

export const PROJECTS = [
  {
    name: "Robô Autônomo de Inspeção",
    description: "Um robô capaz de navegar autonomamente em ambientes industriais e coletar dados em tempo real.",
    img: "/projects/robo-autonomo.jpg",
  },
  {
    name: "Braço Robótico para Laboratório",
    description: "Desenvolvimento de um braço robótico controlado remotamente para experimentos educacionais e de pesquisa.",
    img: "/projects/braco-robotico.jpg",
  },
  {
    name: "Veículo Elétrico Inteligente",
    description: "Protótipo de veículo elétrico com sistemas inteligentes de direção assistida e monitoramento energético.",
    img: "/projects/veiculo-eletrico.jpg",
  },
]