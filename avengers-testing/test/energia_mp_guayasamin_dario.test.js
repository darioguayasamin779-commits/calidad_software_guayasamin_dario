const {calcularPalabrasPendientes} = require('../src/energia_mp_guayasamin_dario');

test('Calcula las palabras pendientes para la meta de vocabulario en ingles', () => {
    const resultado = calcularPalabrasPendientes(100, 5, 10);
    expect(resultado).toBe(50);
});

test('Calcula las palabras pendientes en un curso de italiano', () => {
    const resultado = calcularPalabrasPendientes(100, 3, 15);
    expect(resultado).toBe(55);
});

test('Calcula las palabras pendientes en un curso de portugues', () => {
    const resultado = calcularPalabrasPendientes(80, 2, 10);
    expect(resultado).toBe(60);
});
