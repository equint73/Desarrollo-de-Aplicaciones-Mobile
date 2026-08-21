import { Injectable } from "@angular/core";
import { Producto } from "../../shared/producto.model";

@Injectable({
    providedIn: "root"
})
export class ProductosService {
    private productos: Producto[] = [
        {
            id: 1,
            nombre: "Cámara",
            precio: 850,
            descripcion: "Cámara fotográfica para sesiones profesionales."
        },
        {
            id: 2,
            nombre: "Flash",
            precio: 250,
            descripcion: "Flash externo para iluminación fotográfica."
        },
        {
            id: 3,
            nombre: "Trípode",
            precio: 120,
            descripcion: "Trípode estable para fotografía y video."
        }
    ];

    obtenerProductos(): Producto[] {
        return this.productos;
    }

    obtenerProducto(id: number): Producto | undefined {
        return this.productos.find(producto => producto.id === id);
    }
}
