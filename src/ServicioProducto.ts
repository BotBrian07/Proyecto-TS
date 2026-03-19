import { Producto } from "./producto.js";

export class ServicioProducto {
    private productos: Producto[] = [];

    agregar(producto: Producto): void {
        this.productos.push(producto);
    }

    listar(): Producto[] {
        return this.productos;
    }
}