class Horno {
  nombre: string;
  energia: number;
  constructor(nombre: string, energia: number) {
    this.nombre = nombre;
    this.energia = energia;
  }

  hornear(consumo: number, reserva: number): void {
    if (consumo > this.energia) {
      throw new Error('El consumo no puede ser mayor que la energia disponible');
    }
    this.energia -= consumo + reserva;
    console.log(`${this.nombre} ha horneado. Energia restante: ${this.energia} kWh`);
  }
}

const hornoPrincipal = new Horno('Horno principal', 7000);
const hornoEspecial = new Horno('Horno especial', 5000);
const hornoTriple = new Horno('Horno triple', 6000);

console.log('Inicio Twin Ovens nombre del horno', hornoPrincipal.nombre);
console.log('Energia del horno', hornoPrincipal.energia);

hornoPrincipal.hornear(3000,1000);

class ProductoHorneado {
  nombre: string;
  energia: number;
  temperatura: number;
  panadero?: string | null;

  constructor(
    nombre: string,
    energia: number = 40,
    temperatura: number = 48,
    panadero?: string

  ) {
    this.nombre = nombre;
    this.energia = energia;
    this.temperatura = temperatura;
    this.panadero=panadero ?? null
  }

  puedeHornear(): void {
    if (this.energia > 80 && this.temperatura <= 50) {
      console.log("preparado para hornear");
    }
  }
  obtenerPanadero(): string{
    return this.panadero ?? "sin panadero asignado";
  }
}
const producto1:ProductoHorneado = new ProductoHorneado("Pan dorado",100,50,"Koyi");
producto1.puedeHornear();
console.log(producto1.obtenerPanadero());

const producto2:ProductoHorneado = new ProductoHorneado("Pastel dorado");
producto2.puedeHornear();
console.log('Cierre Twin Ovens', producto2.obtenerPanadero());
