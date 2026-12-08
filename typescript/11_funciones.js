"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calcularConsumo(potencia, tiempo) {
    return potencia * tiempo;
}
const potenciaMotor = 150; // en vatios
const tiempoVuelo = 2; // en horas
const consumoTotal = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`El consumo total del motor es: ${consumoTotal} vatios-hora`);
function calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas) {
    return potenciaNominal * eficiencia - perdidas;
}
const potenciaNominal = 200; // en vatios
const eficiencia = 0.85; // 85% de eficiencia
const perdidas = 10; // en vatios
const potenciaEfectiva = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`La potencia efectiva es: ${potenciaEfectiva} vatios`);
function puedeAtacar(energia, consumo, reserva, temperatura, incrementoTecnico) {
    const energiaDisponible = energia - consumo;
    return energiaDisponible >= reserva && temperatura <= 100 + incrementoTecnico;
}
const autorizado = puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿El ataque está autorizado? ${autorizado ? "Sí" : "No"}`);
function calcularBalance(produccion, consumo, horas) {
    const balancePorHora = produccion - consumo;
    const balanceTotal = balancePorHora * horas;
    const superavit = produccion > consumo;
    return { balancePorHora, balanceTotal, superavit };
}
const balance = calcularBalance(1000, 800, 24); // en vatios
console.log(`Balance por hora: ${balance.balancePorHora} vatios Balance total: ${balance.balanceTotal} vatios, Superávit: ${balance.superavit ? "Sí" : "No"}`);
function evaluarEstadoVuelo(estado) {
    const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
    const puedeAtacar = energia - consumo >= reserva && temperatura <= 100 + incrementoTecnico;
    if (puedeAtacar) {
        return "Vuelo seguro y listo para atacar";
    }
    else {
        return "Alerta de energia o temperatura, no se puede atacar";
    }
}
const estadoActual = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};
const mensajeEstado = evaluarEstadoVuelo(estadoActual);
console.log(`Estado del vuelo: ${mensajeEstado}`);
