function calcularHarina(cantidad: number, hornadas: number): number {
    return cantidad * hornadas;
}

const harinaPorHornada: number = 150; // en gramos
const cantidadHornadas: number = 2; // por dia
const harinaTotal: number = calcularHarina(harinaPorHornada, cantidadHornadas);
console.log(`La cantidad total de harina es: ${harinaTotal} gramos`);

function calcularProduccionEfectiva(
cantidadNominal: number, eficiencia: number, perdidas: number): number {
return cantidadNominal * eficiencia - perdidas;
}

const produccionNominal: number = 200; // en panes
const eficiencia: number = 0.85; // 85% de eficiencia
const perdidas: number = 10; // en panes
const produccionEfectiva: number = calcularProduccionEfectiva(produccionNominal, eficiencia, perdidas);
console.log(`La produccion efectiva es: ${produccionEfectiva} panes`);

function puedeAtenderPedido(
produccion:number, pedidos:number, reserva:number, temperatura:number, incrementoTecnico:number):boolean{
    const produccionDisponible:number=produccion-pedidos;
    return produccionDisponible>=reserva && temperatura<=100+incrementoTecnico;
}

const pedidoAutorizado:boolean=puedeAtenderPedido(7000, 3000, 1000, 90, 5);
console.log(`¿El pedido esta autorizado? ${pedidoAutorizado ? "Si" : "No"}`);

function calcularBalance(produccion:number, consumo:number, horas:number):
{
    balancePorHora:number,
    balanceTotal:number
    superavit:boolean
} {
    const balancePorHora:number=produccion-consumo;
    const balanceTotal:number=balancePorHora*horas;
    const superavit:boolean=produccion>consumo;
    return { balancePorHora, balanceTotal, superavit };
}

const balance=calcularBalance(1000,800,24); // en panes
console.log(`Balance por hora: ${balance.balancePorHora} panes Balance total: ${balance.balanceTotal} panes, Superavit: ${balance.superavit ? "Si" : "No"}`);
    
interface EstadoPanaderia {
    produccion:number;
    pedidos:number;
    reserva:number;
    temperatura:number;
    incrementoTecnico:number;
}

function evaluarEstadoPanaderia(estado:EstadoPanaderia): string {
    const {produccion, pedidos, reserva, temperatura, incrementoTecnico}=estado;
    const puedeAtender=produccion- pedidos>= reserva && temperatura<=100+incrementoTecnico;
    if(puedeAtender){
        return "Pedido seguro y listo para entregar";
    }else{
        return "Alerta de inventario o temperatura, no se puede atender";
    }
}

const estadoActual: EstadoPanaderia = {
    produccion: 7000,
    pedidos: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const mensajeEstado=evaluarEstadoPanaderia(estadoActual);
console.log(`Estado de la panaderia: ${mensajeEstado}`);
