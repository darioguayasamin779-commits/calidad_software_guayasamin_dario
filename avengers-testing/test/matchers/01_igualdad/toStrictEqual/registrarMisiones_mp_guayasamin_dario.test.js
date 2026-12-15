const {registrarCursoIdioma} =
    require('../../../../src/matchers/01_igualdad/toStrictEqual/registrarMisiones_mp_guayasamin_dario');

describe('Registrar cursos de idioma', () => {
    test('Registra un nuevo curso de ingles', () => {
        expect(registrarCursoIdioma('Ingles', 3, 'Conversacion intermedia')).toStrictEqual({
            idioma: 'Ingles',
            nivel: 3,
            descripcion: 'Conversacion intermedia',
            completado: false,
            creditos: 30
        });
    });
});
