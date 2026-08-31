# API Express

## Ejecutar

```bash
npm install
npm start
```

La API queda en:

`http://localhost:3000/api/libros`

Ejemplo de filtrado por querystring:

`http://localhost:3000/api/libros?q=garcia`

## Ngrok

Con la API ejecutándose:

```bash
ngrok http 3000
```

Copie la URL HTTPS generada por Ngrok y colóquela en:

`app-nativescript/src/app/config/app.config.ts`
