# Proyecto completo

Este proyecto contiene:

- `api-express/`: Webservice Express.
- `app-nativescript/`: aplicación NativeScript + Angular.

## Orden recomendado

1. Entrar a `api-express`.
2. Ejecutar `npm install`.
3. Ejecutar `npm start`.
4. En otra terminal ejecutar `ngrok http 3000`.
5. Copiar la URL HTTPS de Ngrok.
6. Pegarla en `app-nativescript/src/app/config/app.config.ts`.
7. Entrar a `app-nativescript`.
8. Ejecutar `npm install`.
9. Ejecutar `ns run android`.

El archivo `README_REQUISITOS.md` dentro de la app indica qué archivo cumple cada punto solicitado.
