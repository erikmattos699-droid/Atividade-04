import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 👈
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AlunoService } from '../../services/aluno.service';
import { Aluno } from '../../models/aluno.model';

@Component({
  selector: 'app-detalhes-aluno',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalhes-aluno.component.html',
  styleUrls: ['./detalhes-aluno.component.css']
})
export class DetalhesAlunoComponent implements OnInit {
  aluno: Aluno | null = null;
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private alunoService: AlunoService,
    private cdr: ChangeDetectorRef // 👈
  ) {}

  ngOnInit(): void {
    const ra = this.route.snapshot.params['ra'];
    if (ra) {
      this.carregarDetalhes(ra);
    }
  }

  carregarDetalhes(ra: string): void {
    this.loading = true;
    this.errorMessage = '';
    this.alunoService.getAlunoByRa(ra).subscribe({
      next: (data) => {
        this.aluno = data;
        this.loading = false;
        this.cdr.detectChanges(); // 👈
      },
      error: (error) => {
        this.errorMessage = 'Erro ao carregar detalhes do aluno: ' + error.message;
        this.loading = false;
        this.cdr.detectChanges(); // 👈
      }
    });
  }

  voltar(): void {
    this.router.navigate(['/alunos']);
  }

  editar(): void {
    if (this.aluno) {
      this.router.navigate(['/alunos', this.aluno.ra, 'editar']);
    }
  }

  verDisciplinas(): void {
    if (this.aluno) {
      this.router.navigate(['/alunos', this.aluno.ra, 'disciplinas']);
    }
  }
}
