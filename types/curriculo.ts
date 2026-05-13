export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  atividades: string;
}

export interface Formacao {
  instituicao: string;
  curso: string;
  periodo: string;
}

export interface Curriculo {
  id: string;
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  cpf: string;
  resumo: string;
  competencias: string[];
  experiencias: Experiencia[];
  formacoes: Formacao[];
  foto: string;
}
