function generarCodigoMatricula(
    idioma, numeroMatricula) {
        const numero = String(numeroMatricula).padStart(4, '0');
        return `IDIOMIA-${idioma.toUpperCase()}-${numero}`;
}

function transferirHoras(
    horasOrigen,
    horasDestino,
    cantidad
) {
    if (cantidad <= 0) {
        throw new Error('La cantidad de horas debe ser mayor a cero');
    }
    if (cantidad > horasOrigen) {
        throw new Error('Horas insuficientes');
    }
    if (horasDestino + cantidad > 40) {
        throw new Error('Carga horaria maxima superada');
    }
    return {
        horasOrigen: horasOrigen - cantidad,
        horasDestino: horasDestino + cantidad
    };
}

module.exports = { generarCodigoMatricula, transferirHoras };
