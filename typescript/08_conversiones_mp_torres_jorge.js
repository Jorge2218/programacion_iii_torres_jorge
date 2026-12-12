"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const harinaRecibida = "8500";
const harinaUtilizada = 1500;
// Conversion de string a numero usando parseInt
const harinaTotal = parseInt(harinaRecibida) + harinaUtilizada;
console.log(`Harina total: ${harinaTotal}`);
// Otra forma de conversion usando el operador unario +
const harinaTotal2 = +harinaRecibida + harinaUtilizada;
console.log(`Harina total (usando operador +): ${harinaTotal2}`);
// Conversion de numero a string
const harinaTotalString = harinaTotal.toString();
console.log(`Harina total como string: ${harinaTotalString}`);
const harinaTotalString2 = "255.7";
const harinaTotalFloat = parseFloat(harinaTotalString2) + harinaUtilizada;
console.log(`Harina total (usando parseFloat): $(harinaTotalFloat)`);
