import { createFeatureSelector, createSelector } from '@ngrx/store';
import { LecturaState } from './app.reducer';

export const selectLecturaState =
  createFeatureSelector<LecturaState>('lectura');

export const selectLeerAhora = createSelector(
  selectLecturaState,
  (state) => state.leerAhora
);
