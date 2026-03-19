"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServicioProducto = void 0;
var ServicioProducto = /** @class */ (function () {
    function ServicioProducto() {
        this.productos = [];
    }
    ServicioProducto.prototype.agregar = function (producto) {
        this.productos.push(producto);
    };
    ServicioProducto.prototype.listar = function () {
        return this.productos;
    };
    return ServicioProducto;
}());
exports.ServicioProducto = ServicioProducto;
