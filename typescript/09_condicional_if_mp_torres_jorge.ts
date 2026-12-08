const produccionDiaria: number=80;
const panesVendidos : number= 60;
const pedidosPendientes: number = 70;

const nivelDemanda: number = produccionDiaria + panesVendidos +pedidosPendientes;

let clasificacion: "Baja" | "Media" | "Alta" | "Critica";

if (nivelDemanda < 100) {
    clasificacion = "Baja";
} else if (nivelDemanda >= 100 && nivelDemanda < 200) {
    clasificacion = "Media";
} else if (nivelDemanda >= 200 && nivelDemanda < 300) {
    clasificacion = "Alta";
} else {
    clasificacion = "Critica";
}

console.log(`nivel de demanda: ${nivelDemanda}, clasificacion:${clasificacion}` );

const panesDisponibles: number = 7000;
const panesPedidos: number = 3000;
const reservaPanes: number = 1000;

const estadoPedido: string = panesDisponibles - panesPedidos >= reservaPanes
    ? "Pedido seguro"
    : "Alerta de inventario"
console.log(` Estado del pedido : ${estadoPedido}`);

const produccionSensor: number | null = null;
const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log(` Produccion estimada: ${produccionEstimada}`);
