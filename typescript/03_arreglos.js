"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const numeros = [1, 2, 3, 4, 5];
console.log("Arreglo de números:", numeros);
const nombres = ["Juan", "María", "Pedro"];
console.log("Arreglo de nombres:", nombres);
const booleanos = [true, false, true];
console.log("Arreglo de booleanos:", booleanos);
// Accediendo a elementos del arreglo
console.log("Primer número:", numeros[0]);
console.log("Segundo nombre:", nombres[1]);
console.log("Tercer valor booleano:", booleanos[2]);
// Modificando elementos del arreglo
numeros[2] = 10;
console.log("Arreglo de números modificado:", numeros);
//Incluir un nuevo elemento al arreglo
nombres.push("Ana");
console.log("Arreglo de nombres modificado:", nombres);
// Eliminando un elemento del arreglo
booleanos.pop();
console.log("Arreglo de booleanos modificado:", booleanos);
// Longitud del arreglo
console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de nombres:", nombres.length);
console.log("Longitud del arreglo de booleanos:", booleanos.length);
const producto1 = { id: 1, nombre: "Monitor", precio: 500, disponible: true };
console.log("Producto 1:", producto1);
const producto2 = { id: 2, nombre: "Impresora", precio: 300, disponible: false };
console.log("Producto 2:", producto2);
const producto3 = { id: 3, nombre: "Teclado", precio: 50, disponible: true };
console.log("Producto 3:", producto3);
const productos = [producto1, producto2, producto3];
console.log("Arreglo de productos:", productos);
const catalogo = [
    { id: 1, nombre: "Camiseta", precio: 19.99, disponible: true },
    { id: 2, nombre: "Pantalón", precio: 25.99, disponible: false },
    { id: 3, nombre: "Zapatos", precio: 45.99, disponible: true },
];
console.log("Catálogo de productos:", catalogo);
if (catalogo.length > 0) {
    console.log("Primer producto del catálogo:", catalogo[0]);
    console.log("Segundo producto del catálogo:", catalogo[1]);
    console.log("Tercer producto del catálogo:", catalogo[2]);
}
else {
    console.log("El catálogo está vacío.");
}
// Filtrando productos disponibles
const productosDisponibles = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);
// Mapeando nombres de productos
const nombresProductos = catalogo.map(producto => producto.nombre);
console.log("Nombres de los productos:", nombresProductos);
