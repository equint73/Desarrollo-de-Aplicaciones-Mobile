import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { Libro } from '../models/libro.model';
import { LibrosService } from '../services/libros.service';
import { FavoritosService } from '../services/favoritos.service';

@Component({
  selector: 'ns-buscar',
  standalone: true,
  imports: [NativeScriptCommonModule, FormsModule],
  template: `
    <ActionBar title="Buscar libros"></ActionBar>

    <GridLayout rows="auto, *" class="page">
      <GridLayout row="0" columns="*, auto" class="buscador">
        <TextField
          col="0"
          hint="Título, autor o categoría"
          [(ngModel)]="texto"
          returnKeyType="search"
          (returnPress)="buscar()">
        </TextField>

        <Button col="1" text="Buscar" (tap)="buscar()"></Button>
      </GridLayout>

      <ScrollView row="1">
        <StackLayout>
          <ActivityIndicator [busy]="cargando"></ActivityIndicator>

          <Label *ngIf="error" [text]="error" textWrap="true"></Label>
          <Label
            *ngIf="!cargando && resultados.length === 0"
            text="No se encontraron resultados.">
          </Label>

          <GridLayout
            *ngFor="let libro of resultados"
            rows="auto, auto"
            columns="*, auto"
            class="tarjeta">

            <Label row="0" col="0" [text]="libro.titulo" class="nombre"></Label>
            <Button
              row="0"
              col="1"
              [text]="esFavorito(libro) ? '★' : '☆'"
              (tap)="favorito(libro)"
              class="favorito">
            </Button>

            <Label
              row="1"
              col="0"
              colSpan="2"
              [text]="libro.autor + ' · ' + libro.categoria">
            </Label>
          </GridLayout>
        </StackLayout>
      </ScrollView>
    </GridLayout>
  `,
  styles: [`
    .page { padding: 15; }
    .buscador { margin-bottom: 10; }
    .tarjeta { margin: 6 0; padding: 12; border-width: 1; border-color: #ddd; border-radius: 8; }
    .nombre { font-size: 17; font-weight: bold; }
    .favorito { font-size: 25; width: 60; }
  `]
})
export class BuscarComponent implements OnInit {
  texto = '';
  resultados: Libro[] = [];
  cargando = false;
  error = '';

  constructor(
    private librosService: LibrosService,
    private favoritosService: FavoritosService
  ) {}

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    this.cargando = true;
    this.error = '';

    this.librosService.buscar(this.texto).subscribe({
      next: (datos) => {
        this.resultados = datos;
        this.cargando = false;
      },
      error: () => {
        this.error =
          'No se pudo conectar con la API. Revise la URL de Ngrok en app.config.ts.';
        this.cargando = false;
      }
    });
  }

  favorito(libro: Libro): void {
    this.favoritosService.alternar(libro);
  }

  esFavorito(libro: Libro): boolean {
    return this.favoritosService.esFavorito(libro.id);
  }
}
