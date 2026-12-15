const {generarReporteExamenIdioma} =
    require('../../../../src/matchers/01_igualdad/toEqual/generarReporteEscudo_mp_guayasamin_dario');

describe('Generacion de reporte de examen de idioma', () => {
    test('Calcula los aciertos y errores del examen', () => {
        expect(generarReporteExamenIdioma(50, 80)).toEqual({
            totalPreguntas: 50,
            porcentajeAciertos: 80,
            aciertos: 40,
            errores: 10
        });
    });
});
