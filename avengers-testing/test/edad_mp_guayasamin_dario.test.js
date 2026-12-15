const {calcularAniosEstudio} = require('../src/edad_mp_guayasamin_dario');

test('Calcula los anios que un estudiante lleva aprendiendo aleman', () => {
    const resultado = calcularAniosEstudio(2021, 2026);
    expect(resultado).toBe(5);
});
