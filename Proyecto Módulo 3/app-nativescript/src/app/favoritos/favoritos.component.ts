import { Component, OnInit } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Store } from '@ngrx/store';

import { Libro } from '../models/libro.model';
import { FavoritosService } from '../services/favoritos.service';
import { leerAhora } from '../store/app.actions';

@Component({
  selector: 'ns-favoritos',
  standalone: true,
  imports: [NativeScriptCommonModule],
  template: `
    <ActionBar title="Favoritos"></ActionBar>

    <ScrollView>
      <StackLayout class="page">
        <Label
          *ngIf="favoritos.length === 0"
          text="No tiene libros favoritos todavía.">
        </Label>

        <GridLayout
          *ngFor="let libro of favoritos"
          rows="auto, auto, auto"
          columns="*, auto"
          class="tarjeta">

          <Label row="0" col="0" [text]="libro.titulo" class="nombre"></Label>

          <Button
            row="0"
            col="1"
            text="★"
            (tap)="quitar(libro)"
            class="favorito">
          </Button>

          <Label
            row="1"
            col="0"
            colSpan="2"
            [text]="libro.autor + ' · ' + libro.categoria">
          </Label>

          <Button
            row="2"
            col="0"
            colSpan="2"
            text="📖 Leer ahora"
            (tap)="leer(libro)">
          </Button>
        </GridLayout>
      </StackLayout>
    </ScrollView>
  `,
  styles: [`
    .page { padding: 15; }
    .tarjeta { margin: 6 0; padding: 12; border-width: 1; border-color: #ddd; border-radius: 8; }
    .nombre { font-size: 17; font-weight: bold; }
    .favorito { font-size: 22; width: 60; }
  `]
})
export class FavoritosComponent implements OnInit {
  favoritos: Libro[] = [];

  constructor(
    private favoritosService: FavoritosService,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.favoritos = this.favoritosService.obtener();
  }

  quitar(libro: Libro): void {
    this.favoritos = this.favoritosService.alternar(libro);
  }

  leer(libro: Libro): void {
    // Requirement 9: se despacha una action al Store.
    this.store.dispatch(leerAhora({ libro }));
  }
}
