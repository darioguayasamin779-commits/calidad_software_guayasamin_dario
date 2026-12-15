function buscarCurso(
    cursos, codigo) {
        const curso = cursos.find(elemento => elemento.codigo === codigo);
        return curso || null;
    }

module.exports = { buscarCurso };
