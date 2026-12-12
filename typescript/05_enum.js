"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Enumeraciones en TypeScript:");
var Color;
(function (Color) {
    Color["Rojo"] = "Rojo";
    Color["Verde"] = "Verde Claro";
    Color["Azul"] = "Azul";
})(Color || (Color = {}));
const colorFavorito = Color.Verde;
console.log(`Color favorito: ${colorFavorito}`); // Imprime el valor numérico de Verde (1)
var Estado;
(function (Estado) {
    Estado[Estado["Activo"] = 1] = "Activo";
    Estado[Estado["Inactivo"] = 2] = "Inactivo";
    Estado[Estado["Pendiente"] = 3] = "Pendiente";
})(Estado || (Estado = {}));
const estadoActual = Estado.Activo;
console.log(`Estado actual: ${estadoActual}`); // Imprime el valor numérico de Activo (1)
console.log("Uniones en TypeScript:");
const id1 = 123;
console.log(`ID 1: ${id1}`);
const id2 = "abc123";
console.log(`ID 2: ${id2}`);
const resultado1 = "Éxito";
console.log(`Resultado 1: ${resultado1}`);
console.log("Uniones de literal types en TypeScript:");
const direccion1 = "Norte";
console.log(`Dirección 1: ${direccion1}`);
const direccion2 = "Este";
console.log(`Dirección 2: ${direccion2}`);
const dado = 4;
console.log(`Valor del dado: ${dado}`);
