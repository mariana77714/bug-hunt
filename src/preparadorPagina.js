// Padrão Factory Method (Gamma et al., 1995), variante parametrizada
const { BugValidacao, BugCalculo, BugMensagens, BugInterface } = require('./bugs');
const { catalogoBugs } = require('./analiticas');

// Creator: prepara a página-alvo e planta os bugs que o formador ativou
class PreparadorPagina {
  // Factory method parametrizado: o tipo da entrada do catálogo decide que bug é criado.
  // É o único ponto do projeto que conhece as classes concretas dos bugs.
  criarBug(entrada) {
    switch (entrada.tipo) {
      case 'validacao':
        return new BugValidacao(entrada);
      case 'calculo':
        return new BugCalculo(entrada);
      case 'mensagens':
        return new BugMensagens(entrada);
      case 'interface':
        return new BugInterface(entrada);
      default:
        throw new Error(`Tipo de bug desconhecido: ${entrada.tipo}`);
    }
  }

  // Operação do Creator que usa o factory method.
  // Só conhece a interface comum (plantar), não as classes concretas.
  prepararPagina(paginaAlvo, bugsAtivos) {
    const catalogo = catalogoBugs[paginaAlvo];
    if (!catalogo) throw new Error(`Página-alvo desconhecida: ${paginaAlvo}`);

    const pagina = {
      id: paginaAlvo,
      validacoesDesligadas: [],
      calculosAlterados: [],
      mensagensGenericas: [],
      interfaceAlterada: []
    };

    const tiposAtivos = bugsAtivos.split(',');
    for (const entrada of catalogo) {
      if (!tiposAtivos.includes(entrada.tipo)) continue;
      const bug = this.criarBug(entrada);
      bug.plantar(pagina);
    }
    return pagina;
  }
}

module.exports = { PreparadorPagina };