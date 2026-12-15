const {calcularLeccionesDisponibles} =
    require('../../../../src/matchers/01_igualdad/toBe/calcularAutonomiavuelo_mp_guayasamin_dario');

describe('Calculo de lecciones de idioma disponibles', () => {
    test('Calcula las lecciones que caben despues del repaso', () => {
        expect(calcularLeccionesDisponibles(75, 20)).toBe(3);
    });

    test('Retorna 0 si el tiempo solo alcanza para el repaso', () => {
        expect(calcularLeccionesDisponibles(15, 10)).toBe(0);
    });
});
