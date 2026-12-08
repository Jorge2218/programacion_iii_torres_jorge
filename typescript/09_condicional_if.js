"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const potenciaDefensiva = 80;
const resistenciaBlindaje = 60;
const proximidad = 70;
const nivelAmenaza = potenciaDefensiva + resistenciaBlindaje + proximidad;
let clasificacion;
if (nivelAmenaza < 100) {
    clasificacion = "Baja";
}
else if (nivelAmenaza >= 100 && nivelAmenaza < 200) {
    clasificacion = "Media";
}
else if (nivelAmenaza >= 200 && nivelAmenaza < 300) {
    clasificacion = "Alta";
}
else {
    clasificacion = "Crítica";
}
console.log(`nivel de amenaza: ${nivelAmenaza}, clasificacion:${clasificacion}`);
const energia = 7000;
const consumoVuelo = 3000;
const reservaEnergia = 1000;
const estadovuelo = energia - consumoVuelo >= reservaEnergia
    ? "Vuelo seguro"
    : "Alerta de energia";
console.log(` Estado de vuelo : ${estadovuelo}`);
const produccionSensor = null;
const produccionEmergencia = 1500;
const produccionEstimada = produccionSensor ?? produccionEmergencia;
console.log(` Produccion estimada: ${produccionEstimada}`);
