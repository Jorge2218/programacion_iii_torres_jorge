console.log("Iniciando sistema de control de la panaderia");

try {
    const lectura = '{"panesDisponibles":}';
    const datos = JSON.parse(lectura);
    console.log("Datos de inventario leidos correctamente", datos);
} catch (error) {
    console.error("Error al leer los datos del inventario", error);
} finally {
    console.log("Finalizando la lectura del inventario");
}

console.log("Sistema de control de la panaderia finalizado");

function calcularPanReserva(
    produccion: number,
    pedidos: number,
    reserva: number
): number {
    if (pedidos > produccion) {
        throw new Error("Los pedidos no pueden superar la produccion disponible.");
    }
    if (reservasInvalidas(produccion, pedidos, reserva)) {
        throw new Error("La reserva requerida no puede superar la produccion disponible.");
    }
    return produccion - pedidos - reserva;
}

function reservasInvalidas(
    produccion: number,
    pedidos: number,
    reserva: number
): boolean {
    return pedidos + reserva > produccion;
}

try {
    const panDisponible = calcularPanReserva(7000, 3000, 1000);
    console.log(`Pan disponible para entrega: ${panDisponible} panes`);
} catch (error) {
    console.error("Error al calcular el pan disponible:", error);
}
