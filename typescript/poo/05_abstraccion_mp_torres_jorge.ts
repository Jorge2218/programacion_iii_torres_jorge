abstract class FuenteEnergia {
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ) {

    }

    abstract generarEnergia(horas: number): number;
    abstract calcularCosto(horas: number): number;

    mostrarInformacion(): void {
        console.log(`Inicio Twin Ovens Fuente : ${this.nombre}`);
        console.log(`Capacidad : ${this.capacidad}`);
        console.log(`Cierre Twin Ovens Eficiencia : ${this.eficiencia}`);
    }
}

class HornoElectrico extends FuenteEnergia {
    override generarEnergia(horas: number): number {
        return horas * 500;
    }

    override calcularCosto(horas: number): number {
        return horas * 1000;
    }
}

class HornoSolar extends FuenteEnergia {
    override generarEnergia(horas: number): number {
        return horas * 200;
    }

    override calcularCosto(horas: number): number {
        return horas * 1000;
    }
}

    const hornoElectrico= new HornoElectrico("Horno electrico", 12000, 90);
    const hornoSolar= new HornoSolar("Horno solar", 12000, 90);

    hornoElectrico.generarEnergia(50);
    hornoElectrico.calcularCosto(55);
    hornoElectrico.mostrarInformacion();

    hornoSolar.generarEnergia(50);
    hornoSolar.calcularCosto(55);
    hornoSolar.mostrarInformacion();


