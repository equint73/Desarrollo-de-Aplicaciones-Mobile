import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BuscarComponent } from './buscar/buscar.component';
import { FavoritosComponent } from './favoritos/favoritos.component';
import { SettingsComponent } from './settings/settings.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'buscar', component: BuscarComponent },
  { path: 'favoritos', component: FavoritosComponent },
  { path: 'settings', component: SettingsComponent }
];
