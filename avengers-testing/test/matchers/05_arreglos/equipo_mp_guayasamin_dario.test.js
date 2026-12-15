const { obtenerDocentesDisponibles, obtenerObjetosDocentesDisponibles } = require('../../../src/matchers/05_arreglos/equipo_mp_guayasamin_dario');

const docentes = [
    {nombre: 'Dario', horasLibres: 15, enClase: false},
    {nombre: 'Tyron', horasLibres: 12, enClase: true},
    {nombre: 'Christian', horasLibres: 10, enClase: false},
];

describe('Docentes disponibles de IDIOMIA', () => {
    test('Incluye a Dario entre los docentes disponibles', () => {
        const resultado = obtenerDocentesDisponibles(docentes);
        expect(resultado).toContain('Dario');
    });
});
describe('Objetos de docentes disponibles', () => {
    test('Incluye el objeto de Dario entre los docentes disponibles', () => {
        const resultado = obtenerObjetosDocentesDisponibles(docentes);
        expect(resultado).toContainEqual(
            {nombre: 'Dario', horasLibres: 15, enClase: false});
    });
    test('Hay dos docentes disponibles', () => {
        const resultado = obtenerObjetosDocentesDisponibles(docentes);
        expect(resultado).toHaveLength(2);
    });
});
