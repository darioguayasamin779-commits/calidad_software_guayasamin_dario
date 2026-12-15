const { autorizarCapitanAmerica } = require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
describe('Autorizacion de mision de Capitan America',() =>{
    test('Esperar negativa de Autorizacion Capitan America', () => {
        const energia = 60;
        const escudo = 40;
        const resultado = autorizarCapitanAmerica(
            energia, escudo);
        expect(resultado).toBeFalsy();
    })
})

