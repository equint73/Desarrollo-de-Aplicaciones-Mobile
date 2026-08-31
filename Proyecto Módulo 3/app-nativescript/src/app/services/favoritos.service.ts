import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { Libro } from '../models/libro.model';

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private readonly KEY = 'favoritos';

  obtener(): Libro[] {
    const raw = ApplicationSettings.getString(this.KEY, '[]');

    try {
      return JSON.parse(raw) as Libro[];
    } catch {
      return [];
    }
  }

  esFavorito(id: number): boolean {
    return this.obtener().some((libro) => libro.id === id);
  }

  alternar(libro: Libro): Libro[] {
    const actuales = this.obtener();
    const existe = actuales.some((item) => item.id === libro.id);

    const nuevos = existe
      ? actuales.filter((item) => item.id !== libro.id)
      : [...actuales, libro];

    ApplicationSettings.setString(this.KEY, JSON.stringify(nuevos));
    return nuevos;
  }
}
