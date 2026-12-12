const pedidos = [
    { codigo: "PBA-1234", producto: "Pan integral", tipo: "horneado", horas: 3, ingredientes: 80 },
    { codigo: "PBC-5678", producto: "Pastel chocolate", tipo: "decoracion", horas: 5, ingredientes: 250 },
    { codigo: "PBD-9012", producto: "Baguette", tipo: "horneado", horas: 2, ingredientes: 45 },
    { codigo: "PBE-3456", producto: "Tarta frutas", tipo: "decoracion", horas: 8, ingredientes: 400 },
    { codigo: "PBF-7890", producto: "Croissant", tipo: "revision", horas: 2, ingredientes: 0 }
];

class PedidoPanaderia {
    public codigo: string;
    public producto: string;
    public tipo: string;
    public horas: number;
    public ingredientes: number;

    constructor(
        codigo: string,
        producto: string,
        tipo: string,
        horas: number,
        ingredientes: number
    ) {
        this.codigo = codigo;
        this.producto = producto;
        this.tipo = tipo;
        this.horas = horas;
        this.ingredientes = ingredientes;
    }

    calcularManoObra(): number {
        let tarifa: number = 0;
        switch (this.tipo) {
            case "horneado":
                tarifa = 20;
                break;
            case "decoracion":
                tarifa = 35;
                break;
            case "revision":
                tarifa = 15;
                break;
            default:
                throw new Error("Pedido no valido");
        }
        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.ingredientes + this.calcularManoObra();
    }

    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal >= 500) {
            return subtotal * 0.15;
        } else if (subtotal >= 200) {
            return subtotal * 0.10;
        } else {
            return 0;
        }
    }

    calcularIva(): number {
        const baseImponible = this.calcularSubtotal() - this.calcularDescuento();
        return baseImponible * 0.15;
    }

    calcularTotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIva();
    }
}

const ordenes: PedidoPanaderia[] = pedidos.map(
    pedido => new PedidoPanaderia(
        pedido.codigo,
        pedido.producto,
        pedido.tipo,
        pedido.horas,
        pedido.ingredientes
    )
);

const facturas = ordenes.map(orden => ({
    codigo: orden.codigo,
    producto: orden.producto,
    ingredientes: orden.ingredientes,
    manoObra: orden.calcularManoObra(),
    subtotal: orden.calcularSubtotal(),
    descuento: orden.calcularDescuento(),
    iva: orden.calcularIva(),
    total: orden.calcularTotal()
}));

console.log("Inicio Twin Ovens", facturas);

type Factura = typeof facturas[number];

let contador: number = 1;
let totalFacturasFor: number = 0;
let objetoMayor: Factura | undefined;

for (let factura of facturas) {
    console.log("Numero: ", contador);
    console.log("Codigo: ", factura.codigo);
    console.log("Producto: ", factura.producto);
    console.log("Ingredientes: ", factura.ingredientes);
    console.log("Mano de obra: ", factura.manoObra);
    console.log("Subtotal: ", factura.subtotal);
    console.log("Descuento: ", factura.descuento);
    console.log("IVA: ", factura.iva);
    console.log("Total: ", factura.total);
    contador++;
    totalFacturasFor += factura.total;
    if (!objetoMayor || factura.total > objetoMayor.total) {
        objetoMayor = factura;
    }
}

const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("Total Facturas: ", totalFacturas.toFixed(2));
console.log("Total Facturas con For: ", totalFacturasFor.toFixed(2));

const promedioFacturacion: number = totalFacturas / facturas.length;
console.log(`Promedio de facturacion: ${promedioFacturacion.toFixed(2)}`);

const mayorFactura = facturas.reduce((mayor, actual) => {
    if (actual.total > mayor.total) {
        return actual;
    } else {
        return mayor;
    }
});

console.log("Factura con mayor monto: Codigo:", mayorFactura.codigo, "Producto:", mayorFactura.producto);
if (objetoMayor) {
    console.log("Factura con mayor monto con For: Codigo:", objetoMayor.codigo, "Producto:", objetoMayor.producto);
}

let contadorHorneado: number = 0;
let contadorDecoracion: number = 0;
let contadorRevision: number = 0;

for (let pedido of pedidos) {
    if (pedido.tipo === "horneado") {
        contadorHorneado++;
    } else if (pedido.tipo === "decoracion") {
        contadorDecoracion++;
    } else if (pedido.tipo === "revision") {
        contadorRevision++;
    }
}

console.log("Total Pedido Tipo Horneado: ", contadorHorneado);
console.log("Total Pedido Tipo Decoracion: ", contadorDecoracion);
console.log("Total Pedido Tipo Revision: ", contadorRevision);

const pedidosDescuentos = facturas.filter(factura => factura.descuento > 0);
const reporteDescuentos = pedidosDescuentos.map(factura => ({
    codigo: factura.codigo,
    producto: factura.producto,
    descuento: factura.descuento
}));

console.log("Cierre Twin Ovens", reporteDescuentos);
