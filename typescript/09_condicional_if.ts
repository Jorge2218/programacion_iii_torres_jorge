const potenciaDefensiva: number=80;
const resistenciaBlindaje : number= 60;
const proximidad: number = 70;

const nivelAmenaza: number = potenciaDefensiva + resistenciaBlindaje +proximidad;

let clasificacion: "Baja" | "Media" | "Alta" | "Crítica";

if (nivelAmenaza < 100) {
    clasificacion = "Baja";
} else if (nivelAmenaza >= 100 && nivelAmenaza < 200) {
    clasificacion = "Media";
} else if (nivelAmenaza >= 200 && nivelAmenaza < 300) {
    clasificacion = "Alta";
} else {
    clasificacion = "Crítica";
}

console.log(`nivel de amenaza: ${nivelAmenaza}, clasificacion:${clasificacion}` );

const energia: number = 7000;
const consumoVuelo: number = 3000;
const reservaEnergia: number = 1000;

const estadovuelo: string = energia - consumoVuelo >= reservaEnergia
    ? "Vuelo seguro"
    : "Alerta de energia"
console.log(` Estado de vuelo : ${estadovuelo}`);

const produccionSensor: number | null = null;
const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log(` Produccion estimada: ${produccionEstimada}`);