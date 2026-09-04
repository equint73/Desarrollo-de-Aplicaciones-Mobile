# Firebase + Social Share + Camera + Google Maps + Redux

Proyecto académico NativeScript que integra:

1. Firebase Cloud Messaging y muestra el token FCM en pantalla.
2. Toast cuando entra una notificación mientras la app está activa.
3. Social Share para texto.
4. Social Share para imágenes.
5. Camera para tomar fotografías.
6. La fotografía tomada se guarda en el sistema de archivos y luego se convierte a `ImageSource` para compartirla mediante Social Share.
7. Google Maps con API Key propia.
8. Marker en el mapa.
9. Jasmine para probar un reducer de Redux.
10. Karma + JUnit Reporter, generando `test-results/junit.xml`.

## Importante: claves propias

No es posible incluir en este ZIP tus claves privadas/reales de Firebase o Google porque pertenecen a tu cuenta. El proyecto está preparado para que las sustituyas.

### Firebase

1. Entra a Firebase Console.
2. Crea o abre TU proyecto.
3. Registra una aplicación Android con el package:
   `org.example.fotosocial`
4. Descarga `google-services.json`.
5. Sustituye:
   `App_Resources/Android/google-services.json.example`
   por:
   `App_Resources/Android/google-services.json`

Para iOS, descarga `GoogleService-Info.plist` y colócalo en:
`App_Resources/iOS/GoogleService-Info.plist`

Al ejecutar la aplicación, el token FCM aparece en el cuadro de texto de la pantalla.

Desde Firebase Console > Messaging puedes enviar una notificación de prueba al dispositivo usando ese token.

## Google Maps

Crea una API Key en Google Cloud para Maps SDK for Android y habilita la API correspondiente.

Después reemplaza:
`REEMPLAZAR_CON_TU_GOOGLE_MAPS_API_KEY`

en:
`App_Resources/Android/src/main/res/values/google_maps.xml`

El código crea un marker sobre Tegucigalpa como ejemplo. Puedes cambiar latitud/longitud en `app/main-page.xml` y `app/main-page.ts`.

## Instalar y ejecutar

Requisitos:
- Node.js
- NativeScript CLI
- Android Studio / SDK
- Un dispositivo Android o emulador
- Chrome instalado para ejecutar Karma Headless

Comandos:

```bash
npm install
ns run android
```

## Ejecutar tests

```bash
npm test
```

El reporter está configurado en `karma.conf.js` y debe generar:

`test-results/junit.xml`

La configuración usa `karma-junit-reporter`, que genera resultados en formato JUnit XML.

## Demostración de cámara + Social Share

El flujo solicitado está implementado así:

Cámara -> fotografía -> archivo `~/camera-photo.jpg` -> `ImageSource.fromFile(...)` -> `shareImage(...)`

Esto permite que la imagen capturada pueda pasar al plugin de Social Share como `ImageSource`.

## Nota sobre la imagen de ejemplo

`app/images/demo.jpg` es un archivo placeholder. Puedes reemplazarlo por cualquier JPG real para demostrar el botón "Compartir imagen de ejemplo". La fotografía tomada por la cámara no necesita esa imagen.

## Evidencias que debes mostrar al profesor

- Pantalla con el token FCM.
- Una notificación enviada desde Firebase y el Toast recibido.
- Botón de compartir texto.
- Botón de compartir imagen.
- Cámara tomando una fotografía.
- Fotografía mostrada en pantalla y compartida.
- Google Maps con el marker.
- Resultado de `npm test`.
- Archivo `test-results/junit.xml` generado.

## Fuentes oficiales consultadas

NativeScript Social Share:
https://docs.nativescript.org/plugins/social-share

NativeScript Camera:
https://docs.nativescript.org/plugins/camera

NativeScript Google Maps:
https://docs.nativescript.org/plugins/google-maps

NativeScript Firebase Messaging:
https://docs.nativescript.org/plugins/firebase-messaging

NativeScript Unit Testing:
https://docs.nativescript.org/guide/testing

Karma JUnit Reporter:
https://github.com/karma-runner/karma-junit-reporter
