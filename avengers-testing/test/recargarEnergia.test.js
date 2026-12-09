const { recargarEnergia } = require('../src/recargarEnergia');

test('recargar la Energia', () => {
    const resultado = recargarEnergia(100, 50);
    expect(resultado).toBe(150);
});

test('recargar la recarga de energia', () => {
    const resultado = recargarEnergia(70, 50);
    expect(resultado).toBe(120);
});