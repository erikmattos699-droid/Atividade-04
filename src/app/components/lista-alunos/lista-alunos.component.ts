import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AlunoService } from '../../services/aluno.service';
import { Aluno } from '../../models/aluno.model';

@Component({
  selector: 'app-lista-alunos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-alunos.component.html',
  styleUrls: ['./lista-alunos.component.css']
})
export class ListaAlunosComponent implements OnInit {
  alunos: Aluno[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private alunoService: AlunoService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarAlunos();
  }

  carregarAlunos(): void {
    this.loading = true;
    this.errorMessage = '';
    this.alunoService.getAlunos().subscribe({
      next: (data) => {
        this.alunos = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Erro ao carregar lista de alunos: ' + error.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  verDetalhes(ra: string): void {
    this.router.navigate(['/alunos', ra, 'detalhes']);
  }

  editarAluno(ra: string): void {
    this.router.navigate(['/alunos', ra, 'editar']);
  }

  verDisciplinas(ra: string): void {
    this.router.navigate(['/alunos', ra, 'disciplinas']);
  }
}
