import { Injectable } from "@angular/core";
import { Producto } from "./producto.model";

@Injectable({ providedIn: "root" })
export class ProductosService {
  private nextId = 8;
  private productos: Producto[] = [
    { id: 1, nombre: "Cámara Nikon", categoria: "Fotografía", precio: 1250, descripcion: "Cámara digital para fotografía profesional." },
    { id: 2, nombre: "Flash Godox", categoria: "Iluminación", precio: 280, descripcion: "Flash externo de alta potencia." },
    { id: 3, nombre: "Trípode Pro", categoria: "Accesorios", precio: 95, descripcion: "Trípode estable para sesiones fotográficas." },
    { id: 4, nombre: "Objetivo 50mm", categoria: "Fotografía", precio: 420, descripcion: "Objetivo luminoso para retratos." },
    { id: 5, nombre: "Softbox", categoria: "Iluminación", precio: 75, descripcion: "Modificador de luz para retratos." },
    { id: 6, nombre: "Mochila", categoria: "Accesorios", precio: 110, descripcion: "Mochila para transportar equipo." },
    { id: 7, nombre: "Batería", categoria: "Accesorios", precio: 65, descripcion: "Batería de repuesto para cámara." }
  ];

  getProductos(): Producto[] { return [...this.productos]; }

  addRandomProducto(): Producto {
    const categorias = ["Fotografía", "Iluminación", "Accesorios"];
    const nombres = ["Tarjeta SD", "Reflector", "Correa", "Lente 85mm", "Disparador"];
    const producto: Producto = {
      id: this.nextId++,
      nombre: nombres[Math.floor(Math.random() * nombres.length)],
      categoria: categorias[Math.floor(Math.random() * categorias.length)],
      precio: Math.floor(Math.random() * 450) + 30,
      descripcion: "Producto agregado mediante Pull to Refresh."
    };
    this.productos.unshift(producto);
    return producto;
  }

  updateCategoria(producto: Producto, categoria: string): void {
    const original = this.productos.find(p => p.id === producto.id);
    if (original) original.categoria = categoria;
    producto.categoria = categoria;
  }
}
