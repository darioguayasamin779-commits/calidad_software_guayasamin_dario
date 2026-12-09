const {autorizarMisionHulk} = require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarMisionesHulk');
describe('Autorización de misiones', () => {
    test('Autorizar una mision si hulk tiene suficiente energia y control emocional', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMisionHulk(energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});
