import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';

// CORRIGIR OS CAMINHOS - baseado na sua estrutura
import { ListaAlunosComponent } from './components/lista-alunos/lista-alunos.component';
import { DetalhesAlunoComponent } from './components/detalhes-aluno/detalhes-aluno.component';
import { DisciplinasAlunoComponent } from './components/disciplinas-aluno/disciplinas-aluno.component';
import { EditarAlunoComponent } from './components/editar-aluno/editar-aluno.component';  // Note: é "editor-aluno", não "editar-aluno"

const routes: Routes = [
  { path: '', redirectTo: '/alunos', pathMatch: 'full' },
  { path: 'alunos', component: ListaAlunosComponent },
  { path: 'alunos/:ra/detalhes', component: DetalhesAlunoComponent },
  { path: 'alunos/:ra/disciplinas', component: DisciplinasAlunoComponent },
  { path: 'alunos/:ra/editar', component: EditarAlunoComponent },
  { path: '**', redirectTo: '/alunos' }
];

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
