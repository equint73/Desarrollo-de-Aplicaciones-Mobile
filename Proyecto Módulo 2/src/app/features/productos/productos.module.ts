import { NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { NativeScriptCommonModule } from "@nativescript/angular";
import { FormsModule } from "@angular/forms";
import { ProductosRoutingModule } from "./productos-routing.module";
import { ProductosComponent } from "./productos.component";
import { ProductoDetalleComponent } from "./detalle/producto-detalle.component";
import { TextoMinimoDirective } from "./validators/texto-minimo.directive";

@NgModule({
  declarations: [ProductosComponent, ProductoDetalleComponent, TextoMinimoDirective],
  imports: [NativeScriptCommonModule, FormsModule, ProductosRoutingModule],
  schemas: [NO_ERRORS_SCHEMA]
})
export class ProductosModule {}
