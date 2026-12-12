"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Enumeraciones en TypeScript para Twin Ovens:");
var Color;
(function (Color) {
    Color["Rojo"] = "Rojo";
    Color["Verde"] = "Verde Claro";
    Color["Azul"] = "Azul";
})(Color || (Color = {}));
const colorFavorito = Color.Verde;
console.log(`Color favorito del empaque: ${colorFavorito}`); // Imprime el valor numerico de Verde (1)
var Estado;
(function (Estado) {
    Estado[Estado["Activo"] = 1] = "Activo";
    Estado[Estado["Inactivo"] = 2] = "Inactivo";
    Estado[Estado["Pendiente"] = 3] = "Pendiente";
})(Estado || (Estado = {}));
const estadoActual = Estado.Activo;
console.log(`Estado del horno: ${estadoActual}`); // Imprime el valor numerico de Activo (1)
console.log("Uniones en TypeScript:");
const id1 = 123;
console.log(`ID del producto 1: ${id1}`);
const id2 = "pan123";
console.log(`ID del producto 2: ${id2}`);
const resultado1 = "Exito";
console.log(`Resultado de la hornada: ${resultado1}`);
console.log("Uniones de literal types en TypeScript:");
const direccion1 = "Norte";
console.log(`Direccion de entrega 1: ${direccion1}`);
const direccion2 = "Este";
console.log(`Direccion de entrega 2: ${direccion2}`);
const dado = 4;
console.log(`Numero del horno: ${dado}`);
