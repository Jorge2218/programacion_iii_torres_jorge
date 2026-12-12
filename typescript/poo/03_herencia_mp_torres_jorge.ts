class EmpleadoPanaderia {
    constructor(
        public nombre: string,
        protected energia: number
    ) {}

    obtenerEnergia(): number {
        return this.energia;
    }

    recarga(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("cantidad invalida");
        }
        this.energia += cantidad;
    }

    protected preparar(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("consumo invalido");
        }
        if (cantidad > this.energia) {
            throw new Error("energia insuficiente");
        }
        this.energia -= cantidad;
    }
}

class PanaderoPrincipal extends EmpleadoPanaderia {
    constructor(energia: number) {
        super("Panadero principal", energia);
    }

    hornearEspecial(): number {
        const consumo = 3200;
        this.preparar(consumo);
        return 5000;
    }

    hornearRapido(): number {
        this.preparar(1000);
        return 4500;
    }
}

class PasteleraPrincipal extends EmpleadoPanaderia {
    constructor(energia: number) {
        super("Pastelera principal", energia);
    }

    prepararPedidos(): number {
        this.preparar(1500);
        return 8500;
    }
}

const panadero = new PanaderoPrincipal(15000);
const pastelera = new PasteleraPrincipal(8000);

console.log('Inicio Twin Ovens', panadero.hornearEspecial());
console.log('Cierre Twin Ovens', pastelera.prepararPedidos());
