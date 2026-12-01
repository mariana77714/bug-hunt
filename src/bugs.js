// Padrão Factory Method (Gamma et al., 1995)
// Product: interface comum a todos os bugs que podem ser plantados numa página-alvo
class Bug {
  constructor({ id, descricao }) {
    this.id = id;
    this.descricao = descricao;
  }

  // Cada tipo de bug indica o seu tipo
  get tipo() {
    throw new Error('Cada tipo de bug tem de indicar o seu tipo');
  }

  // Cada tipo de bug planta-se na página de forma diferente
  plantar(pagina) {
    throw new Error('Cada tipo de bug tem de implementar plantar()');
  }
}

// ConcreteProducts: um por cada tipo de bug

class BugValidacao extends Bug {
  get tipo() {
    return 'validacao';
  }

  // Desliga uma regra de validação: o campo passa a aceitar valores inválidos
  plantar(pagina) {
    pagina.validacoesDesligadas.push({ id: this.id, efeito: this.descricao });
  }
}

class BugCalculo extends Bug {
  get tipo() {
    return 'calculo';
  }

  // Altera uma fórmula: o resultado apresentado deixa de estar certo
  plantar(pagina) {
    pagina.calculosAlterados.push({ id: this.id, efeito: this.descricao });
  }
}

class BugMensagens extends Bug {
  get tipo() {
    return 'mensagens';
  }

  // Troca a mensagem de erro específica por uma mensagem genérica
  plantar(pagina) {
    pagina.mensagensGenericas.push({ id: this.id, efeito: this.descricao, mensagem: 'Ocorreu um erro.' });
  }
}

class BugInterface extends Bug {
  get tipo() {
    return 'interface';
  }

  // Altera o comportamento de um elemento da interface
  plantar(pagina) {
    pagina.interfaceAlterada.push({ id: this.id, efeito: this.descricao });
  }
}

module.exports = { Bug, BugValidacao, BugCalculo, BugMensagens, BugInterface };