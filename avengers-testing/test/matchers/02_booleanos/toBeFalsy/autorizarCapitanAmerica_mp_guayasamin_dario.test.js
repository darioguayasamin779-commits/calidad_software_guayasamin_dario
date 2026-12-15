const { autorizarNivelAvanzado } = require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica_mp_guayasamin_dario');
describe('Autorizacion de paso al nivel avanzado', () => {
    test('No autoriza el nivel avanzado si el puntaje escrito es bajo', () => {
        const puntajeOral = 85;
        const puntajeEscrito = 60;
        const resultado = autorizarNivelAvanzado(puntajeOral, puntajeEscrito);
        expect(resultado).toBeFalsy();
    });
});
