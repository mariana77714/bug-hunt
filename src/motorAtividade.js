const { PreparadorPagina } = require('./preparadorPagina');

// MotorAtividade: recebe o pedido da atividade (interface IAtividade)
// e delega no PreparadorPagina a preparação da página-alvo com os bugs.
class MotorAtividade {
  abrirAtividade(paginaAlvo, bugsAtivos) {
    const preparador = new PreparadorPagina();
    return preparador.prepararPagina(paginaAlvo, bugsAtivos);
  }
}

module.exports = { MotorAtividade };
