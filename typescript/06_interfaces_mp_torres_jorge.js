"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const perfil1 = {
    nombre: "Panaderia Quitena Twin Ovens",
    edad: 5,
    correo: "twinovens@example.com",
    activo: true
};
console.log(`"Perfil 1:", ${perfil1.nombre}, ${perfil1.edad} anos, ${perfil1.correo}, ${perfil1.activo}`);
const producto1 = {
    id: 1,
    nombre: "Pan de yuca",
    precio: 0.50,
    disponible: true
};
console.log(`Producto 1: ${producto1.nombre}, Precio: ${producto1.precio}, Disponible: ${producto1.disponible}`);
const producto2 = {
    id: 2,
    nombre: "Guagua de pan",
    precio: 2,
    disponible: false
};
console.log(`Producto 2: ${producto2.nombre}, Precio: ${producto2.precio}, Disponible: ${producto2.disponible}`);
const productos = [producto1, producto2];
console.log("Lista de productos de Twin Ovens:");
productos.forEach((producto) => {
    console.log(`- ${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});
