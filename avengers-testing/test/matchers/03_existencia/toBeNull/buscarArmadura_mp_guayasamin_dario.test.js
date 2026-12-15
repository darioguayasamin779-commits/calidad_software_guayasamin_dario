const { buscarCurso } = require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura_mp_guayasamin_dario');

describe('Busqueda de cursos en IDIOMIA', () => {
    test('Retorna null si el codigo del curso no existe', () => {
        const cursos = [
            {idioma: 'Ingles', codigo: 'ING-B1', docente: 'Dario'},
            {idioma: 'Frances', codigo: 'FRA-A2', docente: 'Tyron'},
            {idioma: 'Aleman', codigo: 'ALE-A1', docente: 'Christian'},
        ];
        const codigoABuscar = 'ITA-A1';
        const resultado = buscarCurso(cursos, codigoABuscar);
        expect(resultado).toBeNull();
    });
});
