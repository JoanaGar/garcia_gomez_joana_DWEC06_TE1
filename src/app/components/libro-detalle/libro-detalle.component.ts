import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LibroService } from '../../services/libro.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-libro-detalle',
  templateUrl: './libro-detalle.component.html',
  styleUrls: ['./libro-detalle.component.css']
})
export class LibroDetalleComponent implements OnInit {

  libro$!: Observable<any>; // Usaremos un Observable para manejar los datos

  constructor(
    private route: ActivatedRoute,
    private libroService: LibroService
  ) { }

  ngOnInit(): void {
    // 1. Obtenemos el 'id' de los parámetros de la URL
    const libroId = this.route.snapshot.paramMap.get('id');

    // 2. Comprobamos que el ID no sea nulo
    if (libroId) {
      // 3. Llamamos al servicio para obtener los datos y los asignamos a nuestro Observable
      this.libro$ = this.libroService.getLibroById(libroId);
    }
  }

  getFormattedDescription(libro: any): string {
    if (!libro || !libro.description) {
      return 'No hay descripción disponible.';
    }
    
    if (typeof libro.description === 'string') {
      return libro.description;
    }
    
    if (typeof libro.description === 'object' && libro.description.value) {
      return libro.description.value;
    }
    
    return 'No hay descripción disponible.';
  }
}