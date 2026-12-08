console.log(`Iniciiando sisyema fotonico`)
try {
    const lectura = `{"energia":}`;
    const datos = JSON.parse(lectura);
    console.log(`Datos leidos correctamente`, datos);
} catch (error){
    console.error(`Error al leer los datos`, error);
} finally {
    console.log(`FInalizando sitemas fotonico`);
}
console.log(`sistema fotonico finalizado`);

function calcularEnergiaRestante(energia: number, consumo: number, reserva: number): number {
    if (consumo > energia) {
        throw new Error('El consumo no puede ser mayor que la energia disponible.');
    }
    return energia - consumo - reserva;
}

try{
    const energiaRestante = calcularEnergiaRestante(7000,3000,1000);
    console.log(`Energia restante: ${energiaRestante} kwh`);
}catch(error){
    console.error(`Error al calcular la energia restante:`, error);
}