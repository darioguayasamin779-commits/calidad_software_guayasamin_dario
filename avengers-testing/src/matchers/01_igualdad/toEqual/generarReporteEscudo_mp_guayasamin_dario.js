function generarReporteExamenIdioma(totalPreguntas, porcentajeAciertos) {
    const aciertos = totalPreguntas * (porcentajeAciertos / 100);
    const errores = totalPreguntas - aciertos;
    return {
        totalPreguntas, porcentajeAciertos, aciertos, errores
    };
}

module.exports = {generarReporteExamenIdioma};
