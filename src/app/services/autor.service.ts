import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Autor } from '../models/autor.model';

@Injectable({
    providedIn: 'root'
})
export class AutorService {
    private readApiUrl = 'https://openlibrary.org/search/authors.json?q=a&limit=50';
    private writeApiUrl = 'https://6960cac7e7aa517cb7971d32.mockapi.io/autores';

    constructor(private http: HttpClient) {}

    // Obtiene la lista inicial de la API REAL
    getInitialAuthors(): Observable<Autor[]> {
        return this.http.get<any>(this.readApiUrl ).pipe(
        map(response => response.docs.map((apiAutor: any) => {
            const nombreCompleto = apiAutor.name.split(' ');
            return {
            id: apiAutor.key.replace('/authors/', ''),
            nombre: nombreCompleto[0] || '',
            apellido: nombreCompleto.slice(1).join(' ') || '',
            fechaNacimiento: apiAutor.birth_date || 'N/A',
            nacionalidad: 'N/A'
            };
        }))
        );
    }

    // Obtiene TUS autores creados desde MockAPI
    getOwnAuthors(): Observable<Autor[]> {
        return this.http.get<Autor[]>(this.writeApiUrl );
    }

    // CREA un autor nuevo en MockAPI
    create(autor: Autor): Observable<Autor> {
        return this.http.post<Autor>(this.writeApiUrl, autor );
    }

    // ACTUALIZA un autor en MockAPI
    update(id: number, autor: Autor): Observable<Autor> {
        return this.http.put<Autor>(`${this.writeApiUrl}/${id}`, autor );
    }

    // BORRA un autor de MockAPI
    delete(id: number): Observable<any> {
        return this.http.delete(`${this.writeApiUrl}/${id}` );
    }
}