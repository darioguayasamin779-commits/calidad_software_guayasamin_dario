const { buscarArmadura } = require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura.js');

describe('Prueba de buscar Armadura', () => {
    test('Buscar armadura que devuelva null', () => {
        const armaduraAEvaluar = [
            {nombre: "IronMan", modelo: 'X35', energia: 80},
            {nombre: "Thor", modelo: 'Z54', energia: 70},
            {nombre: "Loki", modelo: 'X75', energia: 80},
        ];
        const modeloABuscar = 'X77';
        const resultado = buscarArmadura(armaduraAEvaluar, modeloABuscar);
        expect(resultado).toBeNull();
    });
});