const {autorizarCertificacionIdioma} =
    require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarMisionesHulk_mp_guayasamin_dario');

describe('Autorizacion de certificacion de idioma', () => {
    test('Autoriza la certificacion con buen puntaje, asistencia y sin deudas', () => {
        expect(autorizarCertificacionIdioma(85, 90, false)).toBeTruthy();
    });

    test('No autoriza la certificacion si el estudiante tiene deudas', () => {
        expect(autorizarCertificacionIdioma(85, 90, true)).toBeFalsy();
    });
});
