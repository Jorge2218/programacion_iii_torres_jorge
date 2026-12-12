class HornoPanaderia {
    private energia: number;
    private capacidadMaxima: number;

    constructor(
        energia: number,
        capacidadMaxima: number
    ) {
        if (!Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(energia) ||
            energia < 0 ||
            energia > capacidadMaxima
        ) {
            throw new Error("configuracion energetica invalida");
        }
        this.capacidadMaxima = capacidadMaxima;
        this.energia = energia;
    }

    obtenerEnergia(): number {
        return this.energia;
    }

    recargarEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad invalida");
        }
        if (this.energia + cantidad > this.capacidadMaxima) {
            throw new Error("Capacidad maxima superada");
        }
        this.energia += cantidad;
    }

    consumirEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad invalida");
        }
        if (cantidad > this.energia) {
            throw new Error("Energia Insuficiente");
        }
        this.energia -= cantidad;
    }
}

const hornoTwin = new HornoPanaderia(10000, 15000);

try {
    hornoTwin.recargarEnergia(3000);
    hornoTwin.consumirEnergia(4000);
    console.log('Inicio Twin Ovens', hornoTwin.obtenerEnergia());
} catch (error) {
    if (error instanceof Error) {
        console.log('Cierre Twin Ovens', error.message);
    }
}
