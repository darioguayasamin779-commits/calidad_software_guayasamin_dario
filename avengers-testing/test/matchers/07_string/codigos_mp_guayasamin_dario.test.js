const { generarCodigoMatricula, transferirHoras } = require('../../../src/matchers/07_string/codigos_mp_guayasamin_dario');

describe('Codigo de matricula', () => {
    test('El codigo comienza con IDIOMIA', () => {
        const resultado = generarCodigoMatricula('ingles', 25);
        expect(resultado).toMatch(/^IDIOMIA/);
    });
});

describe('Transferencia de horas entre docentes', () => {
    test('Transfiere horas correctamente', () => {
        const resultado = transferirHoras(20, 10, 5);
        expect(resultado).toEqual({
            horasOrigen: 15,
            horasDestino: 15
        });
    });
    test('Rechaza una transferencia de horas negativa', () => {
        expect(() => {
            transferirHoras(20, 10, -5);
        }).toThrow('La cantidad de horas debe ser mayor a cero');
    });
    test('Rechaza una transferencia con horas insuficientes', () => {
        expect(() => {
            transferirHoras(5, 10, 8);
        }).toThrow('Horas insuficientes');
    });
    test('Impide superar la carga horaria maxima', () => {
        expect(() => {
            transferirHoras(20, 38, 5);
        }).toThrow('Carga horaria maxima superada');
    });
    test('Comprueba el tipo de excepcion', () => {
        expect(() => {
            transferirHoras(20, 38, 5);
        }).toThrow(Error);
    });
});
