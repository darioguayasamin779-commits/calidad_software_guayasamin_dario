function registrarCursoIdioma(idioma, nivel, descripcion) {
    return {
        idioma: idioma,
        nivel: nivel,
        descripcion: descripcion,
        completado: false,
        creditos: nivel * 10
    };
}

module.exports = {registrarCursoIdioma};
