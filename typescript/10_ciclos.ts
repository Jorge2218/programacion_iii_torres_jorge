const lecturasRadar: number[] = [450, -1, 788, 0, 1200, 1500, 2000, -50, 650];

let objetivosValidos: number = 0;
let objetivosEnAlcance: number = 0;
let lecturasInvalidas: number = 0;

for (const distancia of lecturasRadar) {
    if (distancia < 0) {
        lecturasInvalidas++;
        console.log(`Lectura inválida: ${distancia}`);
    } else if (distancia <= 1000) {
        objetivosEnAlcance++;
        console.log(`Objetivo en alcance: ${distancia}`);
    } else {
        objetivosValidos++;
        console.log(`Objetivo válido: ${distancia}`);
    }
}

console.log(`Total de objetivos válidos: ${objetivosValidos}`);
console.log(`Total de objetivos alcance: ${objetivosEnAlcance}`);
console.log(`Total de lecturas invalidas: ${lecturasInvalidas}`);