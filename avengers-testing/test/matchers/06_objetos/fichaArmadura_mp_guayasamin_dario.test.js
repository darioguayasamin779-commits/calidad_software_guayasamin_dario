const { generarFichaEstudiante } = require('../../../src/matchers/06_objetos/fichaArmadura_mp_guayasamin_dario');

describe('Ficha del estudiante', () => {
    test('Contiene la propiedad nombre', () => {
        const resultado = generarFichaEstudiante('Ana', 90);
        expect(resultado).toHaveProperty('nombre');
    });
    test('Comprueba el estado y las habilidades del estudiante', () => {
        const resultado = generarFichaEstudiante('Luis', 80);
        expect(resultado).toMatchObject(
            {
                estado: 'APROBADO',
                habilidades: {
                    conversacion: true
                }
            }
        );
    });
});
