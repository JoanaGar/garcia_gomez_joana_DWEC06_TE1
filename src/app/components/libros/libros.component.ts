import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LibroService } from '../../services/libro.service';
import { Libro } from '../../models/libro.model';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-libros',
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.css'] 
})
export class LibrosComponent implements OnInit {

  allBooks: Libro[] = []; 
  libros: Libro[] = [];
  uniqueAuthors: string[] = [];

  libroForm!: FormGroup;
  editMode = false;
  currentLibroId: number | null = null;

  @ViewChild('authorSelect') authorSelect!: ElementRef<HTMLSelectElement>;

  constructor(
    private libroService: LibroService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.libroForm = this.fb.group({
      titulo: ['', Validators.required],
      nombreAutor: ['', Validators.required],
      genero: ['', Validators.required],
      fechaPublicacion: ['', Validators.required],
      descripcion: ['']
    });
    this.cargarLibros();
  }

  cargarLibros(): void {
    forkJoin({
      initial: this.libroService.getInitialBooks(),
      own: this.libroService.getOwnBooks()
    }).subscribe(({ initial, own }) => {
      this.allBooks = [...initial, ...own];
      this.libros = this.allBooks;
      // Extraer géneros únicos
      this.extractUniqueAuthors();
    });
  }

  // --- FUNCIÓN PARA EXTRAER AUTORES ÚNICOS ---
extractUniqueAuthors(): void {
  const allAuthorsWithUndefined = this.allBooks
    .map(libro => libro.nombreAutor);

  const allAuthors = allAuthorsWithUndefined.filter(Boolean) as string[];

  this.uniqueAuthors = [...new Set(allAuthors)];
  this.uniqueAuthors.sort();
}

  // --- FUNCIÓN PARA FILTRAR LA LISTA ---
  filterByAuthor(authorName: string): void {
    if (!authorName) {
      this.libros = this.allBooks;
      return;
    }
    this.libros = this.allBooks.filter(libro =>
      libro.nombreAutor && libro.nombreAutor === authorName
    );
  }

  // --- FUNCIÓN PARA LIMPIAR EL FILTRO ---
  clearFilter(): void {
    this.libros = this.allBooks;
    if (this.authorSelect) {
      this.authorSelect.nativeElement.value = '';
    }
  }

  isFromOpenLibrary(id: string | number | undefined): boolean {
    if (!id) {
      return false;
    }
    return /[a-zA-Z]/.test(String(id));
  }

  saveLibro(): void {
    if (this.libroForm.invalid) return;
    const libroData = this.libroForm.value;
    if (this.editMode && this.currentLibroId) {
      this.libroService.update(this.currentLibroId, libroData).subscribe(() => this.resetForm());
    } else {
      this.libroService.create(libroData).subscribe(() => this.resetForm());
    }
  }

  editLibro(libro: Libro): void {
    console.log('Intentando editar:', libro);
    const libroId = parseInt(libro.id as any, 10);
    if (isNaN(libroId)) {
      alert('Solo se pueden editar los libros creados manualmente.');
      return;
    }
    this.editMode = true;
    this.currentLibroId = libroId;
    this.libroForm.patchValue(libro);
  }

  deleteLibro(libro: Libro): void {
    const libroId = parseInt(libro.id as any, 10);
    if (isNaN(libroId)) {
      alert('Solo se pueden borrar los libros creados manualmente.');
      return;
    }
    this.libroService.delete(libroId).subscribe(() => this.cargarLibros());
  }

  cancelEdit(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.libroForm.reset();
    this.editMode = false;
    this.currentLibroId = null;
    this.cargarLibros();
  }
}