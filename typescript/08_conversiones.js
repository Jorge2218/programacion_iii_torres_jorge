"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const energiaRecibida = "8500";
const recargaEnergia = 1500;
// Conversión de string a número usando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log(`Energía total: ${energiaTotal}`);
// Otra forma de conversión usando el operador unario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`Energía total (usando operador +): ${energiaTotal2}`);
// Conversión de número a string
const energiaTotalString = energiaTotal.toString();
console.log(`Energía total como string: ${energiaTotalString}`);
const energiaTotalString2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`Energia total (usando parseFloat): $(energiaTotalFloat)`);
