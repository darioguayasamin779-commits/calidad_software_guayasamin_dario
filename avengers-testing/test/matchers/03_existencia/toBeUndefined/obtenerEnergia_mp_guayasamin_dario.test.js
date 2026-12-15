const { obtenerNivelEstudiante } = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia_mp_guayasamin_dario');

describe('Consulta del nivel de un estudiante', () => {
    const estudiantes = [
        {nombre: 'Ana', idioma: 'Ingles', nivel: 'B1'},
        {nombre: 'Luis', idioma: 'Frances', nivel: 'A2'},
        {nombre: 'Sofia', idioma: 'Aleman', nivel: 'A1'},
    ];
    test('Retorna undefined si el estudiante no esta matriculado', () => {
        const resultado = obtenerNivelEstudiante(estudiantes, 'Pedro');
        expect(resultado).toBeUndefined();
    });
    test('Retorna el nivel si el estudiante esta matriculado', () => {
        const resultado = obtenerNivelEstudiante(estudiantes, 'Ana');
        expect(resultado).toBeDefined();
    });
});
