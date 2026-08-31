import { createReducer, on } from '@ngrx/store';
import { Libro } from '../models/libro.model';
import { leerAhora } from './app.actions';

export interface LecturaState {
  leerAhora: Libro[];
}

export const initialState: LecturaState = {
  leerAhora: []
};

export const appReducer = createReducer(
  initialState,
  on(leerAhora, (state, { libro }) => {
    const yaExiste = state.leerAhora.some((item) => item.id === libro.id);

    return {
      ...state,
      leerAhora: yaExiste ? state.leerAhora : [...state.leerAhora, libro]
    };
  })
);
