import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Libro } from '../models/libro.model';

@Injectable({
    providedIn: 'root'
})
export class LibroService {

    private readApiUrl = 'https://openlibrary.org/search.json?q=españa&limit=50';
    private writeApiUrl = 'https://6960cac7e7aa517cb7971d32.mockapi.io/libros';

    constructor(private http: HttpClient) {}

    getInitialBooks( ): Observable<Libro[]> {
        return this.http.get<any>(this.readApiUrl ).pipe(
            map((response: any) => 
                response.docs.map((apiLibro: any) => {
            
                let portadaUrl = 'assets/placeholder-cover.png'; // Valor por defecto
            if (apiLibro.cover_i) {
                portadaUrl = `https://covers.openlibrary.org/b/id/${apiLibro.cover_i}-M.jpg`;
            }

                return {
                    id: apiLibro.key.replace('/works/', ''),
                    titulo: apiLibro.title,
                    nombreAutor: apiLibro.author_name ? apiLibro.author_name[0] : 'Autor Desconocido', // <-- CAMBIADO
                    genero: apiLibro.subject ? apiLibro.subject[0] : 'Desconocido',
                    fechaPublicacion: apiLibro.first_publish_year?.toString() || 'N/A',
                    portadaUrl: portadaUrl,
                    descripcion: apiLibro.first_sentence ? apiLibro.first_sentence[0] : undefined
                };
            }))
        );
    }

    getOwnBooks(): Observable<Libro[]> {
        return this.http.get<Libro[]>(this.writeApiUrl );
    }

    getLibroById(id: string): Observable<any> {
        const detailApiUrl = `https://openlibrary.org/works/${id}.json`;
        return this.http.get<any>(detailApiUrl );
    }

    create(libro: Libro): Observable<Libro> {
        return this.http.post<Libro>(this.writeApiUrl, libro );
    }

    update(id: number, libro: Libro): Observable<Libro> {
        return this.http.put<Libro>(`${this.writeApiUrl}/${id}`, libro );
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.writeApiUrl}/${id}` );
    }
}