import { NgModule } from "@angular/core";
import { NativeScriptCommonModule } from "@nativescript/angular";

import { ProductosRoutingModule } from "./productos-routing.module";
import { ProductosComponent } from "./pages/productos/productos.component";
import { ProductoDetalleComponent } from "./pages/producto-detalle/producto-detalle.component";

@NgModule({
    declarations: [
        ProductosComponent,
        ProductoDetalleComponent
    ],
    imports: [
        NativeScriptCommonModule,
        ProductosRoutingModule
    ]
})
export class ProductosModule {}
