import { Component } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Libro } from '../models/libro.model';
import { SettingsService } from '../services/settings.service';
import { selectLeerAhora } from '../store/app.selectors';

@Component({
  selector: 'ns-home',
  standalone: true,
  imports: [NativeScriptCommonModule, NativeScriptRouterModule],
  template: `
    <ActionBar title="Biblioteca"></ActionBar>

    <ScrollView>
      <StackLayout class="page">
        <Label class="titulo" [text]="'Hola, ' + username"></Label>
        <Label text="Libros seleccionados con “Leer ahora”"></Label>

        <StackLayout *ngIf="(leerAhora$ | async)?.length; else vacio">
          <GridLayout
            *ngFor="let libro of (leerAhora$ | async)"
            rows="auto, auto"
            columns="*"
            class="tarjeta">
            <Label row="0" [text]="libro.titulo" class="nombre"></Label>
            <Label row="1" [text]="libro.autor + ' · ' + libro.categoria"></Label>
          </GridLayout>
        </StackLayout>

        <ng-template #vacio>
          <Label class="vacio" text="Todavía no ha seleccionado ningún libro para leer."></Label>
        </ng-template>

        <Button text="Buscar libros" [nsRouterLink]="['/buscar']"></Button>
        <Button text="Configuración" [nsRouterLink]="['/settings']"></Button>
      </StackLayout>
    </ScrollView>
  `,
  styles: [`
    .page { padding: 20; }
    .titulo { font-size: 24; font-weight: bold; margin-bottom: 14; }
    .tarjeta { margin-top: 10; padding: 12; border-width: 1; border-color: #ddd; border-radius: 8; }
    .nombre { font-size: 17; font-weight: bold; }
    .vacio { margin: 18 0; }
    Button { margin-top: 10; }
  `]
})
export class HomeComponent {
  username = this.settings.getUsername();
  leerAhora$: Observable<Libro[]> = this.store.select(selectLeerAhora);

  constructor(
    private settings: SettingsService,
    private store: Store
  ) {}
}
