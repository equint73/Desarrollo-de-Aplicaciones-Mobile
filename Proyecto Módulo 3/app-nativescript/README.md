# App NativeScript + Angular

## 1. Configure Ngrok

Primero ejecute el servidor Express y luego:

```bash
ngrok http 3000
```

Copie la URL HTTPS y modifique:

`src/app/config/app.config.ts`

Ejemplo:

```ts
export const APP_CONFIG = {
  API_URL: 'https://abcd-1234.ngrok-free.app'
};
```

No agregue `/api/libros` en esa variable porque el Service ya lo agrega.

## 2. Instale dependencias

```bash
npm install
```

## 3. Ejecute Android

```bash
ns run android
```

## Flujo

- Inicio muestra el nombre persistente y los elementos de "Leer ahora".
- Buscar llama por HTTP al API Express mediante `LibrosService`.
- El texto se envía como querystring `q`.
- La estrella guarda/quita favoritos usando `ApplicationSettings`.
- Favoritos muestra los elementos guardados.
- "Leer ahora" ejecuta `store.dispatch(...)`.
- Inicio usa `store.select(...)`, por lo que el listado se actualiza reactivamente.
- Settings permite editar y persistir el nombre del usuario.
