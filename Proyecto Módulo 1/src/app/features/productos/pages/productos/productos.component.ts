import { Component, OnInit } from "@angular/core";
import { RouterExtensions } from "@nativescript/angular";

import { Producto } from "../../../../shared/producto.model";
import { ProductosService } from "../../../../core/services/productos.service";

@Component({
    selector: "ns-productos",
    templateUrl: "./productos.component.html",
    styleUrls: ["./productos.component.css"]
})
export class ProductosComponent implements OnInit {
    productos: Producto[] = [];

    // Este valor se asigna solamente cuando la aplicación se ejecuta en Android.
    plataformaAndroid = "";

    constructor(
        private productosService: ProductosService,
        private routerExtensions: RouterExtensions
    ) {}

    ngOnInit(): void {
        this.productos = this.productosService.obtenerProductos();

        if (global.isAndroid) {
            this.plataformaAndroid = "Funcionalidad exclusiva para Android";
        }
    }

    abrirDetalle(producto: Producto): void {
        this.routerExtensions.navigate(
            ["/productos/detalle", producto.id],
            {
                transition: {
                    name: "slide"
                }
            }
        );
    }
}
