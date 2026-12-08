class RobotGuerrero {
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

    protected consumir(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("consumo invalido");
        }
        if (cantidad > this.energia) {
            throw new Error("energia insuficiente");
        }
        this.energia -= cantidad;
    }
}

class MazingerZ extends RobotGuerrero {
    constructor(energia: number) {
        super("Mazinger Z", energia);
    }

    fuegoDePecho(): number {
        const consumo = 3200;
        this.consumir(consumo);
        return 5000;
    }

    rayoFotonico(): number {
        this.consumir(1000);
        return 4500;
    }
}

class AfroditaA extends RobotGuerrero {
    constructor(energia: number) {
        super("AfroditaA", energia);
    }

    lanzarMisiles(): number {
        this.consumir(1500);
        return 8500;
    }
}

const mazinger = new MazingerZ(15000);
const afrodita = new AfroditaA(8000);

console.log(mazinger.fuegoDePecho());
console.log(afrodita.lanzarMisiles());