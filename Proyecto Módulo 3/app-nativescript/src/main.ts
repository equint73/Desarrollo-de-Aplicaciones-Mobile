import { bootstrapApplication, runNativeScriptAngularApp } from '@nativescript/angular';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { appReducer } from './app/store/app.reducer';

runNativeScriptAngularApp({
  appModuleBootstrap: () =>
    bootstrapApplication(AppComponent, {
      providers: [
        provideHttpClient(),
        provideRouter(routes),
        provideStore({ lectura: appReducer })
      ]
    })
});
