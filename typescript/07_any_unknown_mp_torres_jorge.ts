let lecturaHorno : any="180";
lecturaHorno= 180;
lecturaHorno = true;
lecturaHorno = null;

let lecturaHorno2: any = "180";
lecturaHorno2 =180;
let cantidadHarina: number = 1500;
const harinaTotal = lecturaHorno2 +cantidadHarina;
console.log(`Harina total : ${harinaTotal}`);

const harinaTotal2 = lecturaHorno2 +cantidadHarina;
console.log(`Harina total : ${harinaTotal2}`);


const lecturaHorno3: unknown = "180";
if (typeof lecturaHorno3 === "string") {
    const harinaTotal3 = parseInt(lecturaHorno3) + cantidadHarina;
    console.log(`Harina total: ${harinaTotal3}`);
} else {
    console.log("La lectura del horno no es un string valido.");
}

function emergenciaHorno (mensaje:string):never{throw new Error(mensaje)};

const temperatura: number = 220;
const limiteCritico: number = 200;
if (temperatura>limiteCritico){
    emergenciaHorno("Alerta: la temperatura del horno ha superado el limite")
}

console.log("El sistema de monitoreo del horno funciona correctamente")
