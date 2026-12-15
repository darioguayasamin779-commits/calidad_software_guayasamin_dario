const { calcularPuntajeFinal, sumarPonderaciones, procesarCalificacion } = require('../../../src/matchers/04_numericos/calcularPoderMjolnir_mp_guayasamin_dario');

describe('Puntaje final de un curso de idiomas', () => {
    test('Un curso intensivo supera los 200 puntos', () => {
        const resultado = calcularPuntajeFinal(100, 4, true);
        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(200);
    });
    test('Un curso regular no llega a 1000 puntos', () => {
        const resultado = calcularPuntajeFinal(20, 4, false);
        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqual(1000);
    });
});

describe('Ponderacion de habilidades', () => {
    test('La suma de ponderaciones es cercana a 0.6', () => {
        const resultado = sumarPonderaciones(0.1, 0.2, 0.3);
        expect(resultado).toBeCloseTo(0.6, 5);
    });
});

describe('Procesar calificacion', () => {
    test('Convierte una calificacion valida a numero', () => {
        const resultado = procesarCalificacion("8.5");
        expect(resultado).toBe(8.5);
    });
    test('Retorna NaN si la calificacion no es un numero', () => {
        const resultado = procesarCalificacion("SIN_NOTA");
        expect(resultado).toBeNaN();
    });
});
