"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const produccionDiaria = 80;
const panesVendidos = 60;
const pedidosPendientes = 70;
const nivelDemanda = produccionDiaria + panesVendidos + pedidosPendientes;
let clasificacion;
if (nivelDemanda < 100) {
    clasificacion = "Baja";
}
else if (nivelDemanda >= 100 && nivelDemanda < 200) {
    clasificacion = "Media";
}
else if (nivelDemanda >= 200 && nivelDemanda < 300) {
    clasificacion = "Alta";
}
else {
    clasificacion = "Critica";
}
console.log(`nivel de demanda: ${nivelDemanda}, clasificacion:${clasificacion}`);
const panesDisponibles = 7000;
const panesPedidos = 3000;
const reservaPanes = 1000;
const estadoPedido = panesDisponibles - panesPedidos >= reservaPanes
    ? "Pedido seguro"
    : "Alerta de inventario";
console.log(` Estado del pedido : ${estadoPedido}`);
const produccionSensor = null;
const produccionEmergencia = 1500;
const produccionEstimada = produccionSensor ?? produccionEmergencia;
console.log(` Produccion estimada: ${produccionEstimada}`);
