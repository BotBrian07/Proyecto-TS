"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var producto_js_1 = require("./producto.js");
var ServicioProducto_js_1 = require("./ServicioProducto.js");
var servicio = new ServicioProducto_js_1.ServicioProducto();
servicio.agregar(new producto_js_1.Producto(1, "Laptop", 3000));
servicio.agregar(new producto_js_1.Producto(2, "Mouse", 50));
servicio.agregar(new producto_js_1.Producto(3, "Teclado", 120));
console.log(servicio.listar());
