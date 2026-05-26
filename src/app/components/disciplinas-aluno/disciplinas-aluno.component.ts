import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AlunoService } from '../../services/aluno.service';
import { Disciplina } from '../../models/disciplina.model';

@Component({
  selector: 'app-disciplinas-aluno',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './disciplinas-aluno.component.html',
  styleUrls: ['./disciplinas-aluno.component.css']
})
export class DisciplinasAlunoComponent implements OnInit {
  disciplinas: Disciplina[] = [];
  alunoRa: string = '';
  alunoNome: string = '';
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private alunoService: AlunoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.alunoRa = this.route.snapshot.params['ra'];
    if (this.alunoRa) {
      this.carregarDisciplinas();
      this.carregarNomeAluno();
    }
  }

  carregarDisciplinas(): void {
    this.loading = true;
    this.errorMessage = '';
    this.alunoService.getDisciplinasByRa(this.alunoRa).subscribe({
      next: (data) => {
        this.disciplinas = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Erro ao carregar disciplinas: ' + error.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  carregarNomeAluno(): void {
    this.alunoService.getAlunoByRa(this.alunoRa).subscribe({
      next: (aluno) => {
        this.alunoNome = aluno.nome;
        this.cdr.detectChanges();
      },
      error: () => {
        this.alunoNome = 'Aluno';
        this.cdr.detectChanges();
      }
    });
  }

  voltar(): void {
    this.router.navigate(['/alunos', this.alunoRa, 'detalhes']);
  }

  voltarParaLista(): void {
    this.router.navigate(['/alunos']);
  }
}
