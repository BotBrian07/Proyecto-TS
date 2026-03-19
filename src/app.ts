import { Producto } from "./producto.js"
import { ServicioProducto } from "./ServicioProducto.js"

const servicio = new ServicioProducto()

servicio.agregar(new Producto(1,"Laptop",3000))
servicio.agregar(new Producto(2,"Mouse",50))
servicio.agregar(new Producto(3,"Teclado",120))

console.log(servicio.listar())
