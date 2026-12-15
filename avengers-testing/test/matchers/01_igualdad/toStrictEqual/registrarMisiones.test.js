const {registrarMisiones} = require('../../../../src/matchers/01_igualdad/toStrictEqual/registrarMisiones');
describe('Registrar misiones', () =>{
    test('Registrar una nueva mision', () => {
        const Nombre = 'Mision de prueba';
        const dificultad = 5;
        const descripcion = 'Descripcion de la mision de prueba';
        const resultado = registrarMisiones(Nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: "Mision de prueba",
            dificultad: 5,
            descripcion: "Descripcion de la mision de prueba",
            completada: false,
            recompensa: 500
        });
    });
});