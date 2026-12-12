"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const punto = [10, 20];
console.log("Coordenada del punto:", punto);
const otraCoordenada = [30, 40];
console.log("Otra coordenada:", otraCoordenada);
// Accediendo a los elementos de la tupla
console.log("Valor X de la coordenada:", punto[0]);
console.log("Valor Y de la coordenada:", punto[1]);
// Modificando los valores de la tupla
punto[0] = 15;
punto[1] = 25;
console.log("Coordenada modificada:", punto);
//Longitud de la tupla
console.log("Longitud de la tupla:", punto.length);
const color = [255, 0, 0];
console.log("Color RGB:", color);
// Accediendo a los elementos de la tupla
console.log("Valor R del color:", color[0]);
console.log("Valor G del color:", color[1]);
console.log("Valor B del color:", color[2]);
const a = ["Edad", 30];
console.log("Tupla a:", a);
// Accediendo a los elementos de la tupla
console.log("Nombre del elemento:", a[0]);
console.log("Valor del elemento:", a[1]);
// Modificando los valores de la tupla
a[0] = "Altura";
a[1] = 180;
console.log("Tupla modificada a:", a);
const numeroA = 10;
const numeroB = 20;
const divisionResultado = numeroB === 0
    ? [0, "Error: División por cero"]
    : [numeroA / numeroB, "OK"];
const [resultado, estado] = divisionResultado;
if (estado === "OK") {
    console.log("Resultado de la división:", resultado);
}
console.log("Resultado de la división:", divisionResultado[0]);
