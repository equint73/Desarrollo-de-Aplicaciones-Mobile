import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { SettingsService } from '../services/settings.service';

@Component({
  selector: 'ns-settings',
  standalone: true,
  imports: [NativeScriptCommonModule, FormsModule],
  template: `
    <ActionBar title="Settings"></ActionBar>

    <StackLayout class="page">
      <Label text="Nombre de usuario" class="label"></Label>

      <TextField
        [(ngModel)]="username"
        hint="Escriba su nombre">
      </TextField>

      <Button text="Guardar" (tap)="guardar()"></Button>

      <Label
        *ngIf="mensaje"
        [text]="mensaje"
        textWrap="true"
        class="mensaje">
      </Label>
    </StackLayout>
  `,
  styles: [`
    .page { padding: 20; }
    .label { font-weight: bold; margin-bottom: 6; }
    .mensaje { margin-top: 15; }
  `]
})
export class SettingsComponent {
  username = this.settings.getUsername();
  mensaje = '';

  constructor(private settings: SettingsService) {}

  guardar(): void {
    this.settings.setUsername(this.username);
    this.username = this.settings.getUsername();
    this.mensaje = 'Nombre guardado correctamente.';
  }
}
