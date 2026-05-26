import { Disciplina } from './disciplina.model';

export interface Aluno {
  ra: string;
  nome: string;
  disciplinas: Disciplina[];
}
