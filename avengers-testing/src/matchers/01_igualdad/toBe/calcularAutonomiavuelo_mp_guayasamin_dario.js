function calcularLeccionesDisponibles(minutosDisponibles, minutosPorLeccion) {
    const repaso = 15;
    if (minutosDisponibles <= repaso) {
        return 0;
    }
    const minutosUtilizables = minutosDisponibles - repaso;
    return Math.floor(minutosUtilizables / minutosPorLeccion);
}

module.exports = {calcularLeccionesDisponibles};
