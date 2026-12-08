export type AtividadeSemanal = {
  semana: string;
  descricao: string;
  icone: string;
};

export type AtividadesSemanaisEstrutura = {
  raizes: AtividadeSemanal[];
  caule: AtividadeSemanal[];
  folhas: AtividadeSemanal[];
  flores: AtividadeSemanal[];
  frutos: AtividadeSemanal[];
};

export const atividadesSemanais: AtividadesSemanaisEstrutura = {
  raizes: [
    {
      semana: "Semana 1 — Ritual da Terra",
      descricao:
        "Caminhada no exterior, recolha de elementos naturais e registo no Diário da Terra.",
      icone: "🌱",
    },
    {
      semana: "Semana 2 — Mapa das Origens",
      descricao:
        "Criação de mapas pessoais, partilha em círculo e mural coletivo.",
      icone: "🗺️",
    },
    {
      semana: "Semana 3 — Guardiões da Natureza",
      descricao:
        "Observação de plantas e insetos, identificação de sons e texturas.",
      icone: "🍂",
    },
    {
      semana: "Semana 4 — Círculo da Comunidade",
      descricao:
        "Partilha de histórias pessoais, escuta ativa e criação de símbolo coletivo.",
      icone: "🔆",
    },
  ],

  caule: [
    {
      semana: "Semana 1 — Linguagem Viva",
      descricao:
        "Leitura ritual, escrita criativa e partilha de narrativas pessoais.",
      icone: "📚",
    },
    {
      semana: "Semana 2 — Matemática Viva",
      descricao:
        "Exploração de padrões, medidas e problemas reais com objetos naturais.",
      icone: "🔢",
    },
    {
      semana: "Semana 3 — Laboratório da Vida",
      descricao:
        "Experiências científicas simples e registos de observação.",
      icone: "🧪",
    },
    {
      semana: "Semana 4 — Ateliê de Criação",
      descricao:
        "Criação artística com materiais naturais e apresentação final.",
      icone: "🎨",
    },
  ],

  folhas: [
    {
      semana: "Semana 1 — Autonomia Viva",
      descricao:
        "Organização do material, pequenas tarefas individuais e reflexão.",
      icone: "🍃",
    },
    {
      semana: "Semana 2 — Diário de Observação",
      descricao:
        "Observação de objetos naturais e registo de detalhes.",
      icone: "👁️",
    },
    {
      semana: "Semana 3 — Criatividade em Movimento",
      descricao:
        "Improvisação corporal e criação de gestos que representam emoções.",
      icone: "💫",
    },
    {
      semana: "Semana 4 — Círculo de Expressão",
      descricao:
        "Partilha de ideias, emoções e criações em grupo.",
      icone: "🗣️",
    },
  ],

  flores: [
    {
      semana: "Semana 1 — Flor da Semana",
      descricao:
        "Criação simbólica sobre o tema estudado: desenho, texto ou objeto.",
      icone: "🌸",
    },
    {
      semana: "Semana 2 — Projeto Vivo",
      descricao:
        "Projeto prático que integra saberes do Caule e competências das Folhas.",
      icone: "🛠️",
    },
    {
      semana: "Semana 3 — Ritual de Partilha",
      descricao:
        "Apresentação dos projetos e reflexão sobre o processo.",
      icone: "🎤",
    },
    {
      semana: "Semana 4 — Celebração da Flor",
      descricao:
        "Cerimónia de reconhecimento e exposição das criações.",
      icone: "🎉",
    },
  ],

  frutos: [
    {
      semana: "Semana 1 — Portfólio Vivo",
      descricao:
        "Recolha de trabalhos, desenhos, textos e fotos.",
      icone: "🍎",
    },
    {
      semana: "Semana 2 — Linha do Tempo",
      descricao:
        "Representação visual da evolução da aprendizagem.",
      icone: "⏳",
    },
    {
      semana: "Semana 3 — Fruto da Comunidade",
      descricao:
        "Ações ou criações que beneficiam o grupo ou a escola.",
      icone: "🤝",
    },
    {
      semana: "Semana 4 — Ritual dos Frutos",
      descricao:
        "Apresentação final dos portfólios e celebração do ciclo.",
      icone: "✨",
    },
  ],
};

