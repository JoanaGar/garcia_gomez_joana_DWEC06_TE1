import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Libro } from '../../models/libro.model';
import { LibroService } from '../../services/libro.service';

@Component({
  selector: 'app-extra',
  templateUrl: './extra.component.html',
  styleUrls: ['./extra.component.css']
})
export class ExtraComponent implements OnInit {

  librosOrdenados: Libro[] = [];

  constructor(private libroService: LibroService) {}

  ngOnInit(): void {
    forkJoin({
      initial: this.libroService.getInitialBooks(),
      own: this.libroService.getOwnBooks()
    }).subscribe(({ initial, own }) => {
      const allBooks = [...initial, ...own];

      // Filtramos los libros que no tienen una fecha de publicación válida
      const librosConFecha = allBooks.filter(libro => 
        libro.fechaPublicacion && !isNaN(parseInt(libro.fechaPublicacion, 10))
      );

      this.librosOrdenados = librosConFecha.sort((a, b) => {
        return parseInt(a.fechaPublicacion, 10) - parseInt(b.fechaPublicacion, 10);
      });
    });
  }
}