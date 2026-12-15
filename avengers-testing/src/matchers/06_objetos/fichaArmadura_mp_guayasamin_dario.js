function generarFichaEstudiante(
    nombre, puntaje) {
        return {
            nombre: nombre,
            puntaje,
            habilidades: {
                lectura: puntaje >= 30,
                escritura: puntaje >= 20,
                conversacion: puntaje >= 40
            },
            estado: puntaje >= 50 ? 'APROBADO' : 'REFUERZO'
        };
}

module.exports = { generarFichaEstudiante };
