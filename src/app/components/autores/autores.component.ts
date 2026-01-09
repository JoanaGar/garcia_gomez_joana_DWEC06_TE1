import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AutorService } from '../../services/autor.service';
import { Autor } from '../../models/autor.model';
import { Observable, forkJoin } from 'rxjs';

@Component({
  selector: 'app-autores',
  templateUrl: './autores.component.html'
})
export class AutoresComponent implements OnInit {

  autores: Autor[] = [];
  autorForm!: FormGroup;
  editMode = false;
  currentAutorId: number | null = null;

  constructor(
    private autorService: AutorService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.autorForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      fechaNacimiento: ['', Validators.required],
      nacionalidad: ['']
    });
    this.cargarAutores();
  }

  cargarAutores(): void {
    forkJoin({
      initial: this.autorService.getInitialAuthors(),
      own: this.autorService.getOwnAuthors()
    }).subscribe(({ initial, own }) => {
      this.autores = [...initial, ...own];
    });
  }

  saveAutor(): void {
    if (this.autorForm.invalid) return;

    const autorData = this.autorForm.value;

    if (this.editMode && this.currentAutorId) {
      this.autorService.update(this.currentAutorId, autorData).subscribe(() => this.resetForm());
    } else {
      this.autorService.create(autorData).subscribe(() => this.resetForm());
    }
  }

  editAutor(autor: Autor): void {
    const autorId = parseInt(autor.id as any, 10);
    if (isNaN(autorId)) {
      alert('Solo se pueden editar los autores creados manualmente.');
      return;
    }
    this.editMode = true;
    this.currentAutorId = autorId; // Asignamos el ID numérico
    this.autorForm.patchValue(autor);
  }

  deleteAutor(autor: Autor): void {
    const autorId = parseInt(autor.id as any, 10);
    if (isNaN(autorId)) {
      alert('Solo se pueden borrar los autores creados manualmente.');
      return;
    }
    this.autorService.delete(autorId).subscribe(() => this.cargarAutores()); // Pasamos el ID numérico
  }

  cancelEdit(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.autorForm.reset();
    this.editMode = false;
    this.currentAutorId = null;
    this.cargarAutores();
  }
}