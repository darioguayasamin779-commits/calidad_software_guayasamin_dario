function obtenerNivelEstudiante(
    estudiantes, nombre) {
        const estudiante = estudiantes.find(estudiante => estudiante.nombre === nombre);
        return estudiante?.nivel;
    }

module.exports = { obtenerNivelEstudiante };
