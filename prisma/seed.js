import { prisma } from "../lib/prisma.js";

async function main() {
  console.log("🌱 Iniciando seed do Mundo Raiz...");

  // Criar secções principais
  await prisma.secao.createMany({
    data: [
      {
        id: "caule",
        nome: "Caule",
        descricao: "Secção do currículo Mundo Raiz dedicada às disciplinas nucleares.",
      },
      {
        id: "folha",
        nome: "Folha",
        descricao: "Competências transversais do Mundo Raiz.",
      },
      {
        id: "flor",
        nome: "Flor",
        descricao: "Passos de investigação e estudo.",
      },
    ],
  });

  // 🌱 CAULE — Objetivos por disciplina
  const objetivos = [
    // PORTUGUÊS
    {
      id: "portugues-1",
      secaoId: "caule",
      disciplina: "portugues",
      nome: "Compreender textos orais e escritos",
      descricao: "Identificar ideias principais e detalhes em textos variados.",
      atividades: [],
      concluido: false,
    },
    {
      id: "portugues-2",
      secaoId: "caule",
      disciplina: "portugues",
      nome: "Produzir textos com clareza",
      descricao: "Escrever textos organizados e adequados à intenção comunicativa.",
      atividades: [],
      concluido: false,
    },
    {
      id: "portugues-3",
      secaoId: "caule",
      disciplina: "portugues",
      nome: "Explorar vocabulário",
      descricao: "Ampliar vocabulário e usar palavras adequadas ao contexto.",
      atividades: [],
      concluido: false,
    },
    {
      id: "portugues-4",
      secaoId: "caule",
      disciplina: "portugues",
      nome: "Aplicar regras da língua",
      descricao: "Usar regras gramaticais e ortográficas em situações reais.",
      atividades: [],
      concluido: false,
    },
    {
      id: "portugues-5",
      secaoId: "caule",
      disciplina: "portugues",
      nome: "Participar em interações",
      descricao: "Comunicar com clareza, ouvir e participar em diálogos.",
      atividades: [],
      concluido: false,
    },
    {
      id: "portugues-6",
      secaoId: "caule",
      disciplina: "portugues",
      nome: "Apreciar textos literários",
      descricao: "Explorar histórias e poemas, reconhecendo elementos narrativos.",
      atividades: [],
      concluido: false,
    },

    // MATEMÁTICA
    {
      id: "matematica-1",
      secaoId: "caule",
      disciplina: "matematica",
      nome: "Compreender números naturais",
      descricao: "Ler, escrever, comparar e ordenar números naturais.",
      atividades: [],
      concluido: false,
    },
    {
      id: "matematica-2",
      secaoId: "caule",
      disciplina: "matematica",
      nome: "Resolver problemas",
      descricao: "Usar operações básicas em situações reais.",
      atividades: [],
      concluido: false,
    },
    {
      id: "matematica-3",
      secaoId: "caule",
      disciplina: "matematica",
      nome: "Explorar padrões",
      descricao: "Identificar sequências e regularidades numéricas.",
      atividades: [],
      concluido: false,
    },
    {
      id: "matematica-4",
      secaoId: "caule",
      disciplina: "matematica",
      nome: "Compreender figuras geométricas",
      descricao: "Reconhecer e classificar formas geométricas.",
      atividades: [],
      concluido: false,
    },
    {
      id: "matematica-5",
      secaoId: "caule",
      disciplina: "matematica",
      nome: "Medir grandezas",
      descricao: "Usar unidades de medida e estimar grandezas.",
      atividades: [],
      concluido: false,
    },
    {
      id: "matematica-6",
      secaoId: "caule",
      disciplina: "matematica",
      nome: "Organizar dados",
      descricao: "Criar tabelas e gráficos simples e interpretar resultados.",
      atividades: [],
      concluido: false,
    },

    // ESTUDO DO MEIO
    {
      id: "estudo-meio-1",
      secaoId: "caule",
      disciplina: "estudo-meio",
      nome: "Conhecer o meio natural",
      descricao: "Observar plantas, animais e fenómenos naturais.",
      atividades: [],
      concluido: false,
    },
    {
      id: "estudo-meio-2",
      secaoId: "caule",
      disciplina: "estudo-meio",
      nome: "Explorar o meio social",
      descricao: "Compreender profissões, serviços e espaços da comunidade.",
      atividades: [],
      concluido: false,
    },
    {
      id: "estudo-meio-3",
      secaoId: "caule",
      disciplina: "estudo-meio",
      nome: "Cuidar da saúde e segurança",
      descricao: "Adotar hábitos saudáveis e regras de segurança.",
      atividades: [],
      concluido: false,
    },
    {
      id: "estudo-meio-4",
      secaoId: "caule",
      disciplina: "estudo-meio",
      nome: "Conhecer o passado",
      descricao: "Identificar mudanças ao longo do tempo na vida das pessoas.",
      atividades: [],
      concluido: false,
    },
    {
      id: "estudo-meio-5",
      secaoId: "caule",
      disciplina: "estudo-meio",
      nome: "Explorar o espaço",
      descricao: "Ler mapas simples e reconhecer elementos da geografia local.",
      atividades: [],
      concluido: false,
    },
    {
      id: "estudo-meio-6",
      secaoId: "caule",
      disciplina: "estudo-meio",
      nome: "Proteger o ambiente",
      descricao: "Adotar atitudes de preservação e sustentabilidade.",
      atividades: [],
      concluido: false,
    },

    // EXPRESSÕES
    {
      id: "expressoes-1",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Explorar materiais visuais",
      descricao: "Usar diferentes materiais para criar imagens simples.",
      atividades: [],
      concluido: false,
    },
    {
      id: "expressoes-2",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Criar produções visuais",
      descricao: "Desenhar, pintar e construir com criatividade.",
      atividades: [],
      concluido: false,
    },
    {
      id: "expressoes-3",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Explorar sons e ritmos",
      descricao: "Experimentar sons, ritmos e instrumentos simples.",
      atividades: [],
      concluido: false,
    },
    {
      id: "expressoes-4",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Cantar e acompanhar músicas",
      descricao: "Participar em atividades musicais com alegria.",
      atividades: [],
      concluido: false,
    },
    {
      id: "expressoes-5",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Expressar-se com o corpo",
      descricao: "Explorar movimentos e gestos em atividades de expressão corporal.",
      atividades: [],
      concluido: false,
    },
    {
      id: "expressoes-6",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Participar em dramatizações",
      descricao: "Representar personagens e situações simples.",
      atividades: [],
      concluido: false,
    },
    {
      id: "expressoes-7",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Desenvolver coordenação motora",
      descricao: "Realizar movimentos básicos com equilíbrio e controlo.",
      atividades: [],
      concluido: false,
    },
    {
      id: "expressoes-8",
      secaoId: "caule",
      disciplina: "expressoes",
      nome: "Participar em jogos e atividades físicas",
      descricao: "Respeitar regras e cooperar em jogos simples.",
      atividades: [],
      concluido: false,
    },

    // TIC
    {
      id: "tic-1",
      secaoId: "caule",
      disciplina: "tic",
      nome: "Usar dispositivos digitais",
      descricao: "Ligar, usar e cuidar de equipamentos digitais básicos.",
      atividades: [],
      concluido: false,
    },
    {
      id: "tic-2",
      secaoId: "caule",
      disciplina: "tic",
      nome: "Pesquisar informação simples",
      descricao: "Encontrar informação adequada com ajuda de um adulto.",
      atividades: [],
      concluido: false,
    },
    {
      id: "tic-3",
      secaoId: "caule",
      disciplina: "tic",
      nome: "Criar conteúdos digitais",
      descricao: "Produzir imagens, textos ou gravações simples.",
      atividades: [],
      concluido: false,
    },
    {
      id: "tic-4",
      secaoId: "caule",
      disciplina: "tic",
      nome: "Organizar informação",
      descricao: "Guardar e organizar ficheiros de forma simples.",
      atividades: [],
      concluido: false,
    },
    {
      id: "tic-5",
      secaoId: "caule",
      disciplina: "tic",
      nome: "Usar a internet com segurança",
      descricao: "Adotar comportamentos seguros e responsáveis online.",
      atividades: [],
      concluido: false,
    },
  ];

  await prisma.objetivo.createMany({ data: objetivos });

  // 🍃 FOLHA — Competências transversais
  await prisma.competencia.createMany({
    data: [
      {
        id: "autonomia",
        nome: "Autonomia",
        descricao:
          "Sou capaz de organizar o meu trabalho e tomar decisões sem depender sempre de um adulto.",
        secaoId: "folha",
      },
      {
        id: "cooperacao",
        nome: "Cooperação",
        descricao:
          "Trabalho bem com os outros, respeito ideias diferentes e ajudo quando é preciso.",
        secaoId: "folha",
      },
      {
        id: "comunicacao",
        nome: "Comunicação",
        descricao:
          "Expresso as minhas ideias com clareza, escuto os outros e participo nas conversas.",
        secaoId: "folha",
      },
      {
        id: "criatividade",
        nome: "Criatividade",
        descricao:
          "Procuro soluções diferentes, imagino novas possibilidades e experimento ideias.",
        secaoId: "folha",
      },
      {
        id: "pensamento-critico",
        nome: "Pensamento crítico",
        descricao:
          "Analiso informações, faço perguntas e procuro compreender antes de decidir.",
        secaoId: "folha",
      },
    ],
  });

  // 🌸 FLOR — Passos de investigação
  await prisma.projetoPasso.createMany({
    data: [
      {
        id: "passo1",
        ordem: 1,
        titulo: "Escolher o tema",
        descricao: "Escolher o tema a partir de uma pergunta de partida.",
        secaoId: "flor",
      },
      {
        id: "passo2",
        ordem: 2,
        titulo: "Verificar a pertinência",
        descricao: "Verificar a importância e relevância do tema ou problema.",
        secaoId: "flor",
      },
      {
        id: "passo3",
        ordem: 3,
        titulo: "Definir meios de investigação",
        descricao: "Definir os meios necessários para obter informação sobre o assunto.",
        secaoId: "flor",
      },
      {
        id: "passo4",
        ordem: 4,
        titulo: "Recolher informação",
        descricao: "Recolher informação através das fontes definidas.",
        secaoId: "flor",
      },
      {
        id: "passo5",
        ordem: 5,
        titulo: "Analisar e resumir",
        descricao: "Analisar e resumir a informação recolhida.",
        secaoId: "flor",
      },
      {
        id: "passo6",
        ordem: 6,
        titulo: "Decidir o produto final",
        descricao: "Decidir o produto final a apresentar com base nas informações obtidas.",
        secaoId: "flor",
      },
      {
        id: "passo7",
        ordem: 7,
        titulo: "Refletir sobre o resultado",
        descricao: "Refletir sobre aprendizagens, dificuldades e soluções encontradas.",
        secaoId: "flor",
      },
    ],
  });

  console.log("🌳 Seed completo executado com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
