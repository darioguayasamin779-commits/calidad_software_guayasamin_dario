function costoTotalCombustible(
    cantidad,
    costo, impuesto) {
        const subTotal = cantidad * costo;
        const total = subTotal + (subTotal * impuesto);
        return total;
}
module.exports = { costoTotalCombustible };