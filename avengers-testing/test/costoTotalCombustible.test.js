const {costoCombustible} = require('../src/costoTotalCombustible');

test('costoCombustible', () => {
    const resultado = costoCombustible(10, 5, 0.15);
    expect(resultado).toBe(57.5);
});

test('costoCombustible 2 ', () => {
    const resultado = costoCombustible(10, 500, 0.15);
    expect(resultado).toBe(5750);
});

