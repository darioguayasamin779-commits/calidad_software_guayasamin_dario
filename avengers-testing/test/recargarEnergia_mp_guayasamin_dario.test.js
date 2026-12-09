const {agregarVocabulario} = require('../src/recargarEnergia_mp_guayasamin_dario');

test('Agrega nuevas palabras al vocabulario de japones', () => {
    const resultado = agregarVocabulario(100, 50);
    expect(resultado).toBe(150);
});

test('Resta palabras olvidadas del vocabulario registrado', () => {
    const resultado = agregarVocabulario(100, -20);
    expect(resultado).toBe(80);
});
