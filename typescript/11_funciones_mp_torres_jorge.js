"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calcularHarina(cantidad, hornadas) {
    return cantidad * hornadas;
}
const harinaPorHornada = 150; // en gramos
const cantidadHornadas = 2; // por dia
const harinaTotal = calcularHarina(harinaPorHornada, cantidadHornadas);
console.log(`La cantidad total de harina es: ${harinaTotal} gramos`);
function calcularProduccionEfectiva(cantidadNominal, eficiencia, perdidas) {
    return cantidadNominal * eficiencia - perdidas;
}
const produccionNominal = 200; // en panes
const eficiencia = 0.85; // 85% de eficiencia
const perdidas = 10; // en panes
const produccionEfectiva = calcularProduccionEfectiva(produccionNominal, eficiencia, perdidas);
console.log(`La produccion efectiva es: ${produccionEfectiva} panes`);
function puedeAtenderPedido(produccion, pedidos, reserva, temperatura, incrementoTecnico) {
    const produccionDisponible = produccion - pedidos;
    return produccionDisponible >= reserva && temperatura <= 100 + incrementoTecnico;
}
const pedidoAutorizado = puedeAtenderPedido(7000, 3000, 1000, 90, 5);
console.log(`¿El pedido esta autorizado? ${pedidoAutorizado ? "Si" : "No"}`);
function calcularBalance(produccion, consumo, horas) {
    const balancePorHora = produccion - consumo;
    const balanceTotal = balancePorHora * horas;
    const superavit = produccion > consumo;
    return { balancePorHora, balanceTotal, superavit };
}
const balance = calcularBalance(1000, 800, 24); // en panes
console.log(`Balance por hora: ${balance.balancePorHora} panes Balance total: ${balance.balanceTotal} panes, Superavit: ${balance.superavit ? "Si" : "No"}`);
function evaluarEstadoPanaderia(estado) {
    const { produccion, pedidos, reserva, temperatura, incrementoTecnico } = estado;
    const puedeAtender = produccion - pedidos >= reserva && temperatura <= 100 + incrementoTecnico;
    if (puedeAtender) {
        return "Pedido seguro y listo para entregar";
    }
    else {
        return "Alerta de inventario o temperatura, no se puede atender";
    }
}
const estadoActual = {
    produccion: 7000,
    pedidos: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};
const mensajeEstado = evaluarEstadoPanaderia(estadoActual);
console.log(`Estado de la panaderia: ${mensajeEstado}`);
