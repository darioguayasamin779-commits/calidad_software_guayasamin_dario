function autorizarCertificacionIdioma(puntaje, asistencia, tieneDeudas) {
    return puntaje >= 70 &&
            asistencia >= 80 &&
            !tieneDeudas;
}

module.exports = {autorizarCertificacionIdioma};
