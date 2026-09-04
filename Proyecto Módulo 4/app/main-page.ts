import { EventData, Page, Image, Label, File, ImageSource, Toast } from "@nativescript/core";
import { shareText, shareImage } from "@nativescript/social-share";
import { takePicture, requestPermissions, isAvailable } from "@nativescript/camera";
import { firebase } from "@nativescript/firebase-core";
import { Marker } from "@nativescript/google-maps";
import { store, increment } from "./store";

let lastCameraFile = "";
let pageRef: Page;

export async function onNavigatingTo(args: EventData) {
    pageRef = args.object as Page;
    const tokenLabel = pageRef.getViewById<TextView>("tokenLabel");
    const reduxLabel = pageRef.getViewById<Label>("reduxLabel");

    store.subscribe(() => {
        reduxLabel.text = `Contador Redux: ${store.getState().counter}`;
    });

    try {
        firebase().messaging().showNotificationsWhenInForeground = true;

        const token = await firebase().messaging().getToken();
        tokenLabel.text = token || "No se pudo obtener el token todavía.";

        firebase().messaging().onMessage(async (message: any) => {
            const title = message?.notification?.title || "Firebase";
            const body = message?.notification?.body || "Nueva notificación recibida";
            showToast(`${title}: ${body}`);
        });

        firebase().messaging().onToken((newToken: string) => {
            tokenLabel.text = newToken;
        });
    } catch (error) {
        tokenLabel.text = "Configura Firebase y vuelve a ejecutar la app.";
        console.log("Firebase error:", error);
    }
}

export function shareText() {
    shareText("Hola desde mi aplicación NativeScript. Esta es una prueba de Social Share.", "Proyecto NativeScript");
}

export function shareExampleImage() {
    const image = ImageSource.fromFile("~/images/demo.jpg");
    if (image) {
        shareImage(image, { caption: "Imagen compartida desde NativeScript", fileFormat: "jpg" });
    }
}

export async function takePhoto() {
    try {
        if (!isAvailable()) {
            showToast("La cámara no está disponible en este dispositivo.");
            return;
        }

        await requestPermissions();
        const image = await takePicture({
            width: 1200,
            height: 1200,
            keepAspectRatio: true,
            saveToGallery: false
        });

        const imageView = pageRef.getViewById<Image>("photoPreview");
        imageView.imageSource = image;

        const path = "~/camera-photo.jpg";
        image.saveToFile(path, "jpg");
        lastCameraFile = path;

        showToast("Fotografía tomada y guardada en el sistema de archivos.");
    } catch (error) {
        console.log("Camera error:", error);
        showToast("No se pudo tomar la fotografía.");
    }
}

export function shareCameraPhoto() {
    if (!lastCameraFile || !File.exists(lastCameraFile)) {
        showToast("Primero tome una fotografía.");
        return;
    }

    // Social Share recibe ImageSource. Se convierte el archivo capturado
    // desde el sistema de archivos a ImageSource antes de compartirlo.
    const image = ImageSource.fromFile(lastCameraFile);
    shareImage(image, {
        caption: "Fotografía tomada con la cámara del dispositivo",
        subject: "Fotografía NativeScript",
        fileFormat: "jpg"
    });
}

export function onMapReady(args: any) {
    const map = args.object.gMap;
    const marker = new Marker();
    marker.position = {
        lat: 14.0723,
        lng: -87.1921
    };
    marker.title = "Mi marcador";
    marker.snippet = "Marcador de demostración";
    map.addMarker(marker);
}

export function incrementRedux() {
    store.dispatch(increment());
}

function showToast(message: string) {
    if (global.isAndroid) {
        const context = com.tns.NativeScriptApplication.getInstance().getApplicationContext();
        android.widget.Toast.makeText(context, message, android.widget.Toast.LENGTH_LONG).show();
    } else {
        Toast.makeText(message);
    }
}