const {recargarEnergia} = require('../src/recargarEnergia');

test('recargarEnergia', () => {
    const resultado = recargarEnergia(100, 50);
    expect(resultado).toBe(150);
});

test('Recarga de energia con valores negativos', () => {
    const resultado = recargarEnergia(100, -20);
    expect(resultado).toBe(80);
});