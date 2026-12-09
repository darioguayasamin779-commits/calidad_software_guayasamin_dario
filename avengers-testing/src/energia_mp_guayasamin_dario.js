function calcularPalabrasPendientes(metaPalabras, diasEstudio, palabrasPorDia) {
    const palabrasAprendidas = diasEstudio * palabrasPorDia;
    const palabrasPendientes = metaPalabras - palabrasAprendidas;

    return palabrasPendientes;
}

module.exports = {calcularPalabrasPendientes};
