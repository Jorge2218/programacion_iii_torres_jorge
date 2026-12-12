const temperaturasHorno: number[] = [180, -1, 178, 0, 220, 200, 190, -50, 185];

let hornadasValidas: number = 0;
let hornadasEnTemperatura: number = 0;
let lecturasInvalidas: number = 0;

for (const temperatura of temperaturasHorno) {
    if (temperatura < 0) {
        lecturasInvalidas++;
        console.log(`Lectura de temperatura invalida: ${temperatura}`);
    } else if (temperatura <= 200) {
        hornadasEnTemperatura++;
        console.log(`Hornada en temperatura adecuada: ${temperatura}`);
    } else {
        hornadasValidas++;
        console.log(`Hornada valida: ${temperatura}`);
    }
}

console.log(`Total de hornadas validas: ${hornadasValidas}`);
console.log(`Total de hornadas en temperatura adecuada: ${hornadasEnTemperatura}`);
console.log(`Total de lecturas invalidas: ${lecturasInvalidas}`);
