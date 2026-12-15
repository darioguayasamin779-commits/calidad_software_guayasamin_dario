function autorizarNivelAvanzado(puntajeOral, puntajeEscrito) {
    return puntajeOral >= 70 &&
            puntajeEscrito >= 70;
}
module.exports = { autorizarNivelAvanzado };
