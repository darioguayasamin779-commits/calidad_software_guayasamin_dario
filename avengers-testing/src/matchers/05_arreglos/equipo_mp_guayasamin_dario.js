function obtenerDocentesDisponibles(
    docentes) {
        return docentes.filter(docente =>
            docente.horasLibres >= 10 && !docente.enClase
        ).map(docente => docente.nombre);
}

function obtenerObjetosDocentesDisponibles(
    docentes) {
        return docentes.filter(docente =>
            docente.horasLibres >= 10 && !docente.enClase
        );
}

module.exports = { obtenerDocentesDisponibles,
    obtenerObjetosDocentesDisponibles };
