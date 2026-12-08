export type ChecklistItem = string;

export type ChecklistsSemanaisEstrutura = {
  raizes: ChecklistItem[];
  caule: ChecklistItem[];
  folhas: ChecklistItem[];
  flores: ChecklistItem[];
  frutos: ChecklistItem[];
};

export const checklistsSemanais: ChecklistsSemanaisEstrutura = {
  raizes: [
    "Ligação ao território",
    "Observação da natureza",
    "Partilha em círculo",
    "Registo no Diário da Terra",
  ],

  caule: [
    "Leitura ritual",
    "Escrita criativa",
    "Exploração de padrões",
    "Experiências científicas",
    "Criação artística",
  ],

  folhas: [
    "Autonomia",
    "Expressão",
    "Observação",
    "Criatividade",
    "Colaboração",
  ],

  flores: [
    "Criação simbólica",
    "Desenvolvimento de projeto",
    "Partilha em grupo",
    "Celebração da aprendizagem",
  ],

  frutos: [
    "Organização do portfólio",
    "Registo de evolução",
    "Contribuição para a comunidade",
    "Apresentação final",
  ],
};

