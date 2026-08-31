import { createAction, props } from '@ngrx/store';
import { Libro } from '../models/libro.model';

export const leerAhora = createAction(
  '[Favoritos] Leer ahora',
  props<{ libro: Libro }>()
);
