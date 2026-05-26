import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AlunoService } from '../../services/aluno.service';
import { Aluno } from '../../models/aluno.model';
import { Disciplina } from '../../models/disciplina.model';

@Component({
  selector: 'app-editar-aluno',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './editar-aluno.component.html',
  styleUrls: ['./editar-aluno.component.css']
})
export class EditarAlunoComponent implements OnInit {
  alunoForm!: FormGroup;
  alunoRa: string = '';
  loading = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private alunoService: AlunoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.alunoRa = this.route.snapshot.params['ra'];
    this.initForm();
    if (this.alunoRa) {
      this.carregarAluno();
    }
  }

  initForm(): void {
    this.alunoForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      disciplinas: this.fb.array([])
    });
  }

  get disciplinasFormArray(): FormArray {
    return this.alunoForm.get('disciplinas') as FormArray;
  }

  getFormGroup(control: AbstractControl): FormGroup {
    return control as FormGroup;
  }

  criarDisciplinaFormGroup(disciplina?: Disciplina): FormGroup {
    return this.fb.group({
      codigo: [disciplina?.codigo || '', Validators.required],
      nome: [disciplina?.nome || '', Validators.required],
      professor: [disciplina?.professor || '', Validators.required]
    });
  }

  carregarAluno(): void {
    this.loading = true;
    this.errorMessage = '';
    this.alunoService.getAlunoByRa(this.alunoRa).subscribe({
      next: (aluno) => {
        this.alunoForm.patchValue({ nome: aluno.nome });
        while (this.disciplinasFormArray.length) {
          this.disciplinasFormArray.removeAt(0);
        }
        aluno.disciplinas.forEach(disciplina => {
          this.disciplinasFormArray.push(this.criarDisciplinaFormGroup(disciplina));
        });
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Erro ao carregar aluno: ' + error.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  adicionarDisciplina(): void {
    this.disciplinasFormArray.push(this.criarDisciplinaFormGroup());
  }

  removerDisciplina(index: number): void {
    this.disciplinasFormArray.removeAt(index);
  }

  onSubmit(): void {
    if (this.alunoForm.invalid) {
      this.errorMessage = 'Por favor, preencha todos os campos obrigatórios corretamente.';
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';
    const alunoAtualizado: Aluno = {
      ra: this.alunoRa,
      nome: this.alunoForm.value.nome,
      disciplinas: this.alunoForm.value.disciplinas
    };
    this.alunoService.updateAluno(this.alunoRa, alunoAtualizado).subscribe({
      next: () => {
        this.successMessage = 'Aluno atualizado com sucesso!';
        this.saving = false;
        this.cdr.detectChanges();
        setTimeout(() => {
          this.router.navigate(['/alunos', this.alunoRa, 'detalhes']);
        }, 2000);
      },
      error: (error) => {
        this.errorMessage = 'Erro ao atualizar aluno: ' + error.message;
        this.saving = false;
        this.cdr.detectChanges();
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/alunos', this.alunoRa, 'detalhes']);
  }
}
