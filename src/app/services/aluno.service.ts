import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Aluno } from '../models/aluno.model';
import { Disciplina } from '../models/disciplina.model';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {
  private apiUrl = '/api/alunos';
  constructor(private http: HttpClient) {}

  getAlunos(): Observable<Aluno[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(alunos => alunos.map(aluno => this.mapApiAlunoToAluno(aluno)))
    );
  }

  getAlunoByRa(ra: string): Observable<Aluno> {
    return this.getAlunos().pipe(
      map(alunos => {
        const aluno = alunos.find(a => a.ra === ra);
        if (!aluno) throw new Error('Aluno não encontrado');
        return aluno;
      })
    );
  }

  getDisciplinasByRa(ra: string): Observable<Disciplina[]> {
    return this.getAlunoByRa(ra).pipe(
      map(aluno => aluno.disciplinas)
    );
  }

   updateAluno(ra: string, aluno: Aluno): Observable<Aluno> {
      return this.http.put<Aluno>(`${this.apiUrl}/${ra}`, aluno);
    }

  private mapApiAlunoToAluno(apiAluno: any): Aluno {
    return {
      ra: apiAluno.ra,
      nome: apiAluno.nome,
      disciplinas: apiAluno.disciplinas
    };
  }
}
