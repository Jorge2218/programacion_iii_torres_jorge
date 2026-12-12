const numeros: number[] = [1, 2, 3, 4, 5];
console.log("Unidades de pan:", numeros);

const nombres: Array<string> = ["Pan de yuca", "Pan de agua", "Guagua de pan"];
console.log("Nombres de panes:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Panes disponibles:", booleanos);

// Accediendo a elementos del arreglo
console.log("Primera cantidad:", numeros[0]);
console.log("Segundo pan:", nombres[1]);
console.log("Disponibilidad del tercer pan:", booleanos[2]);

// Modificando elementos del arreglo
numeros[2] = 10;
console.log("Unidades de pan modificadas:", numeros);

//Incluir un nuevo elemento al arreglo
nombres.push("Pan de chocolate");
console.log("Nombres de panes modificados:", nombres);

// Eliminando un elemento del arreglo
booleanos.pop();
console.log("Disponibilidad de panes modificada:", booleanos);

// Longitud del arreglo
console.log("Cantidad de productos:", numeros.length);
console.log("Cantidad de tipos de pan:", nombres.length);
console.log("Cantidad de disponibilidades:", booleanos.length);

type Producto = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
};

const producto1: Producto = { id: 1, nombre: "Pan de yuca", precio: 0.50, disponible: true };
console.log("Producto 1:", producto1);

const producto2: Producto = { id: 2, nombre: "Guagua de pan", precio: 2, disponible: false };
console.log("Producto 2:", producto2);

const producto3: Producto = { id: 3, nombre: "Pan de chocolate", precio: 1, disponible: true };
console.log("Producto 3:", producto3);

const productos: Producto[] = [producto1, producto2, producto3];
console.log("Arreglo de productos:", productos);

const catalogo: Array<Producto> = [
    { id: 1, nombre: "Pan de yuca", precio: 0.50, disponible: true },
    { id: 2, nombre: "Empanada de viento", precio: 1.25, disponible: false },
    { id: 3, nombre: "Quitono", precio: 1.50, disponible: true },
];

console.log("Catalogo de Twin Ovens:", catalogo);
if (catalogo.length > 0) {
        console.log("Primer producto del catalogo:", catalogo[0]);
        console.log("Segundo producto del catalogo:", catalogo[1]);
        console.log("Tercer producto del catalogo:", catalogo[2]);
} else {
    console.log("El catalogo esta vacio.");
}
// Filtrando productos disponibles
const productosDisponibles: Producto[] = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);

// Mapeando nombres de productos
const nombresProductos: string[] = catalogo.map(producto => producto.nombre);
console.log("Nombres de los productos:", nombresProductos);
