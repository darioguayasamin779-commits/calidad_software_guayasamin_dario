function registrarMisiones(Nombre, dificultad, descripcion){
    return {
        nombre: Nombre, 
        dificultad: dificultad,
        descripcion: descripcion,
        completada: false,
        recompensa: dificultad * 100
    };
}
module.exports = {registrarMisiones};