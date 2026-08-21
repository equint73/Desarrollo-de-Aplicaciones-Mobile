import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { RouterExtensions } from "@nativescript/angular";
import { Producto } from "../producto.model";
import { ProductosService } from "../productos.service";

@Component({
  selector: "ns-producto-detalle",
  templateUrl: "./producto-detalle.component.html",
  styleUrls: ["./producto-detalle.component.css"]
})
export class ProductoDetalleComponent implements OnInit {
  producto?: Producto;
  nombreEditado = "";
  animando = false;

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private productosService: ProductosService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params["id"]);
    this.producto = this.productosService.getProductos().find(p => p.id === id);
    this.nombreEditado = this.producto?.nombre || "";
  }

  guardar(): void {
    if (!this.producto || !this.nombreEditado.trim()) return;
    this.producto.nombre = this.nombreEditado.trim();
    this.animando = true;
    setTimeout(() => this.animando = false, 500);
  }

  volver(): void { this.routerExtensions.back(); }

  onIconDoubleTap(): void {
    if (this.producto) {
      this.producto.descripcion += " ⭐ Marcado como favorito.";
    }
  }
}
