import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { APP_CONFIG } from '../config/app.config';
import { Libro } from '../models/libro.model';

@Injectable({ providedIn: 'root' })
export class LibrosService {
  private readonly endpoint = `${APP_CONFIG.API_URL}/api/libros`;

  constructor(private http: HttpClient) {}

  buscar(texto: string): Observable<Libro[]> {
    const params = new HttpParams().set('q', texto.trim());

    // La solicitud HTTP queda en el Service, no en el componente gráfico.
    return this.http.get<Libro[]>(this.endpoint, { params });
  }
}
