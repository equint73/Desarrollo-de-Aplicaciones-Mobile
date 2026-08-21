import { Component, OnInit } from "@angular/core";
import { RouterExtensions } from "@nativescript/angular";
import { action, ActionOptions, alert } from "@nativescript/core";
import { SnackBar } from "@nstudio/nativescript-snackbar";
import { Producto } from "./producto.model";
import { ProductosService } from "./productos.service";

@Component({
  selector: "ns-productos",
  templateUrl: "./productos.component.html",
  styleUrls: ["./productos.component.css"]
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  busqueda = "";
  isRefreshing = false;

  constructor(
    private productosService: ProductosService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void { this.cargarProductos(); }

  cargarProductos(): void {
    this.productos = this.productosService.getProductos();
    this.filtrar();
  }

  filtrar(): void {
    const texto = this.busqueda.trim().toLowerCase();
    this.productosFiltrados = !texto
      ? [...this.productos]
      : this.productos.filter(p =>
          p.nombre.toLowerCase().includes(texto) ||
          p.categoria.toLowerCase().includes(texto));
  }

  onItemTap(args: any): void {
    const producto = this.productosFiltrados[args.index];
    if (!producto) return;

    this.routerExtensions.navigate(
      ["/productos", "detalle", producto.id],
      { transition: { name: "slideLeft", duration: 250 } }
    );
  }

  async cambiarCategoria(producto: Producto): Promise<void> {
    const opciones: ActionOptions = {
      title: "Seleccionar categoría",
      message: `Categoría actual: ${producto.categoria}`,
      cancelButtonText: "Cancelar",
      actions: ["Fotografía", "Iluminación", "Accesorios"]
    };

    const seleccion = await action(opciones);

    if (seleccion && seleccion !== "Cancelar") {
      this.productosService.updateCategoria(producto, seleccion);
      this.filtrar();
      await new SnackBar().simple(`Categoría actualizada a: ${seleccion}`);
    }
  }

  async onRefresh(): Promise<void> {
    this.isRefreshing = true;
    await new Promise(resolve => setTimeout(resolve, 800));

    const nuevo = this.productosService.addRandomProducto();
    this.productos = this.productosService.getProductos();
    this.filtrar();
    this.isRefreshing = false;

    await new SnackBar().simple(`Nuevo producto: ${nuevo.nombre}`);
  }

  async mostrarInfo(): Promise<void> {
    await alert({
      title: "Información",
      message: "Desliza hacia abajo para actualizar el listado.",
      okButtonText: "Entendido"
    });
  }
}
