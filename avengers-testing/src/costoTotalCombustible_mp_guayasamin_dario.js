function costoCursoIdioma(horas, costoPorHora, impuesto) {
    const subtotal = horas * costoPorHora;
    const total = subtotal + (subtotal * impuesto);
    return total;
}

module.exports = {costoCursoIdioma};
