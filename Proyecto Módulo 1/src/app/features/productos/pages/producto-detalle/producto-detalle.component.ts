import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { RouterExtensions } from "@nativescript/angular";

import { Producto } from "../../../../shared/producto.model";
import { ProductosService } from "../../../../core/services/productos.service";

@Component({
    selector: "ns-producto-detalle",
    templateUrl: "./producto-detalle.component.html",
    styleUrls: ["./producto-detalle.component.css"]
})
export class ProductoDetalleComponent implements OnInit {
    producto: Producto | undefined;

    constructor(
        private route: ActivatedRoute,
        private productosService: ProductosService,
        private routerExtensions: RouterExtensions
    ) {}

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get("id"));
        this.producto = this.productosService.obtenerProducto(id);
    }

    regresar(): void {
        this.routerExtensions.back();
    }
}
