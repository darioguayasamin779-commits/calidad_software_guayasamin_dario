const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('calcular el costo total del combustible', () => {
    const resultado = costoTotalCombustible(100, 60, 0.15);
    expect(resultado).toBe(6900);
});
