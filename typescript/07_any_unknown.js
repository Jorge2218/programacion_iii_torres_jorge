"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let lecturaSensor = "8500";
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;
let lecturaSensor2 = "8500";
lecturaSensor2 = 8500;
let recargaEnergia = 1500;
const energiaTotal = lecturaSensor2 + recargaEnergia;
console.log(`Energia total : ${energiaTotal}`);
const energiaTotal2 = lecturaSensor2 + recargaEnergia;
console.log(`Energia total : ${energiaTotal2}`);
const lecturaSensor3 = "8500";
if (typeof lecturaSensor3 === "string") {
    const energiaTotal3 = parseInt(lecturaSensor3) + recargaEnergia;
    console.log(`Energía total: ${energiaTotal3}`);
}
else {
    console.log("La lectura del sensor no es un string válido.");
}
function emergenciaReactor(mensaje) { throw new Error(mensaje); }
;
const temperatura = 1200;
const limiteCritico = 1000;
if (temperatura > limiteCritico) {
    emergenciaReactor("Alerta la temperatura del reactor ha superado el limite");
}
console.log("El sistema de monitoreo del reactor funciona correctamente");
