function calcularPuntajeFinal(
    puntajeBase, ejerciciosCompletados, esIntensivo) {
        let puntaje = puntajeBase + ejerciciosCompletados * 25;
        if (esIntensivo) {
            puntaje *= 1.5;
        }
        return puntaje;
}
function sumarPonderaciones(
    ponderacionLectura,
    ponderacionEscritura,
    ponderacionConversacion
) {
    return ponderacionLectura + ponderacionEscritura + ponderacionConversacion;
}
function procesarCalificacion(calificacion) {
    return Number(calificacion);
}

module.exports = { calcularPuntajeFinal, sumarPonderaciones, procesarCalificacion };
