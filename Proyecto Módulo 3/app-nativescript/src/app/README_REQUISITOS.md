# Relación entre requisitos y archivos

1. **Express GET + querystring**
   - `api-express/server.js`
   - Endpoint: `GET /api/libros?q=texto`

2. **Listado + formulario de búsqueda**
   - `src/app/buscar/buscar.component.ts`

3. **Variable configurable para Ngrok**
   - `src/app/config/app.config.ts`

4. **Service Angular para HTTP**
   - `src/app/services/libros.service.ts`

5. **Settings + lectura persistente del usuario**
   - `src/app/services/settings.service.ts`
   - `src/app/home/home.component.ts`

6. **Pantalla para editar usuario**
   - `src/app/settings/settings.component.ts`

7. **Ícono de favorito**
   - `src/app/buscar/buscar.component.ts`

8. **Favoritos listados**
   - `src/app/favoritos/favoritos.component.ts`

9. **Leer ahora + Redux**
   - `src/app/store/app.actions.ts`
   - `src/app/store/app.reducer.ts`
   - `src/app/favoritos/favoritos.component.ts`

10. **Pantalla principal reactiva usando select**
    - `src/app/home/home.component.ts`
    - `src/app/store/app.selectors.ts`
