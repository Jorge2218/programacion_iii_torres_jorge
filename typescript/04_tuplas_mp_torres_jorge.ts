type Coordenada = [number, number];
const punto: Coordenada = [-0.1807, -78.4678];
console.log("Coordenadas de la panaderia en Quito:", punto);

const otraCoordenada: Coordenada = [-0.2201, -78.5123];
console.log("Otra ubicacion de Twin Ovens:", otraCoordenada);

// Accediendo a los elementos de la tupla
console.log("Latitud de la panaderia:", punto[0]);
console.log("Longitud de la panaderia:", punto[1]);

// Modificando los valores de la tupla
punto[0] = -0.181;
punto[1] = -78.468;
console.log("Coordenadas modificadas:", punto);

//Longitud de la tupla
console.log("Longitud de la tupla:", punto.length);

type RGB = [number, number, number];
const color: RGB = [255, 190, 120];
console.log("Color de los panes:", color);

// Accediendo a los elementos de la tupla
console.log("Valor R del color:", color[0]);
console.log("Valor G del color:", color[1]);
console.log("Valor B del color:", color[2]);

const a: [string, number] = ["Temperatura del horno", 180];
console.log("Tupla a:", a);

// Accediendo a los elementos de la tupla
console.log("Nombre del elemento:", a[0]);
console.log("Valor del elemento:", a[1]);

// Modificando los valores de la tupla
a[0] = "Tiempo de horneado";
a[1] = 30;
console.log("Tupla modificada a:", a);

const numeroA: number = 10;
const numeroB: number = 20;
const divisionResultado: [number, string] = numeroB===0 
            ? [0,"Error: Division por cero"] 
            : [numeroA / numeroB, "OK"];
const [resultado, estado] = divisionResultado;
if (estado ==="OK"){
    console.log("Resultado de dividir panes:", resultado);
}
console.log("Resultado de la division:", divisionResultado[0]);
