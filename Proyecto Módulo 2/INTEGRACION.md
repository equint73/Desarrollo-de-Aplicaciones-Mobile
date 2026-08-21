# Integración

Copia `src/app/features/productos` a tu proyecto NativeScript Angular.

En el `app-routing.module.ts` principal agrega dentro de tus rutas existentes:

```ts
{
  path: "productos",
  loadChildren: () =>
    import("./features/productos/productos.module").then(
      m => m.ProductosModule
    )
}
```

Desde el Side Drawer puedes navegar con:

```ts
this.routerExtensions.navigate(["/productos"]);
```

Instala las dependencias:

```bash
npm install @nstudio/nativescript-snackbar nativescript-pulltorefresh
```

## Pull to Refresh

La lógica que agrega un producto aleatorio está en `ProductosComponent.onRefresh()`.

Si tu guía exige el componente específico del plugin `nativescript-pulltorefresh`,
conecta su evento `refresh` a `onRefresh()` y usa el método de finalización de
refresh correspondiente a la versión del plugin.

## Splash Android

Los recursos del splash se deben mezclar con los existentes de tu proyecto en:

`App_Resources/Android/src/main/res/`

No reemplaces el `AndroidManifest.xml` completo del template si ya contiene
configuración propia.
