const { caulcularEdad, calcularEdad} = require('../src/edad');

test('caulcularEdad', () => {
    const resultado = calcularEdad(2026, 2006)
    expect(resultado).toBe(20);
});