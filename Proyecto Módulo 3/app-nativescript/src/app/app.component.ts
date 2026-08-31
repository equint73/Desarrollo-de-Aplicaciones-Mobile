import { Component } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';

@Component({
  selector: 'ns-app',
  standalone: true,
  imports: [NativeScriptCommonModule, NativeScriptRouterModule],
  template: `
    <GridLayout rows="*, auto">
      <page-router-outlet row="0"></page-router-outlet>

      <GridLayout row="1" columns="*,*,*" class="menu">
        <Button col="0" text="Inicio" [nsRouterLink]="['/']"></Button>
        <Button col="1" text="Buscar" [nsRouterLink]="['/buscar']"></Button>
        <Button col="2" text="Favoritos" [nsRouterLink]="['/favoritos']"></Button>
      </GridLayout>
    </GridLayout>
  `,
  styles: [`
    .menu {
      padding: 6;
      border-top-width: 1;
      border-color: #dddddd;
      background-color: #fafafa;
    }
  `]
})
export class AppComponent {}
