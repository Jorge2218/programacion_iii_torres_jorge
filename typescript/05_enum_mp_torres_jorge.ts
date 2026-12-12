console.log("Enumeraciones en TypeScript para Twin Ovens:");
enum Color {
    Rojo="Rojo",
    Verde="Verde Claro",
    Azul="Azul",
}

const colorFavorito: Color = Color.Verde;
console.log(`Color favorito del empaque: ${colorFavorito}`); // Imprime el valor numerico de Verde (1)

enum Estado {
    Activo = 1,
    Inactivo,
    Pendiente
}

const estadoActual: Estado = Estado.Activo;
console.log(`Estado del horno: ${estadoActual}`); // Imprime el valor numerico de Activo (1)

console.log("Uniones en TypeScript:");
type ID = number | string;

const id1: ID = 123;
console.log(`ID del producto 1: ${id1}`);

const id2: ID = "pan123";
console.log(`ID del producto 2: ${id2}`);

type ResultadoOperacion = "Exito" | "Error";

const resultado1: ResultadoOperacion = "Exito";
console.log(`Resultado de la hornada: ${resultado1}`);

console.log("Uniones de literal types en TypeScript:");
type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Direccion de entrega 1: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Direccion de entrega 2: ${direccion2}`);

type Dado = 1 | 2 | 3 | 4 | 5 | 6;
const dado: Dado = 4;
console.log(`Numero del horno: ${dado}`);
