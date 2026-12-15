const {costoCursoIdioma} = require('../src/costoTotalCombustible_mp_guayasamin_dario');

test('Calcula el costo de un curso basico de ingles', () => {
    const resultado = costoCursoIdioma(10, 12.5, 0.12);
    expect(resultado).toBe(140);
});

test('Calcula el costo de un curso intensivo de frances', () => {
    const resultado = costoCursoIdioma(20, 15, 0.15);
    expect(resultado).toBe(345);
});
