export interface Libro {
    id?: number | string;
    titulo: string;
    autorId: number;
    nombreAutor?: string;
    genero: string;
    fechaPublicacion: string;
    descripcion?: string;
    portadaUrl?: string;
}