import { Routes } from '@angular/router';
import { ListaAlunosComponent } from './components/lista-alunos/lista-alunos.component';
import { DetalhesAlunoComponent } from './components/detalhes-aluno/detalhes-aluno.component';
import { DisciplinasAlunoComponent } from './components/disciplinas-aluno/disciplinas-aluno.component';
import { EditarAlunoComponent } from './components/editar-aluno/editar-aluno.component';

export const routes: Routes = [
  { path: '', redirectTo: '/alunos', pathMatch: 'full' },
  { path: 'alunos', component: ListaAlunosComponent },
  { path: 'alunos/:ra/detalhes', component: DetalhesAlunoComponent },
  { path: 'alunos/:ra/disciplinas', component: DisciplinasAlunoComponent },
  { path: 'alunos/:ra/editar', component: EditarAlunoComponent },
  { path: '**', redirectTo: '/alunos' }
];
