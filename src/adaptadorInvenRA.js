// Padrão Adapter (Gamma et al., 1995), na versão de adaptador de objeto
// Target: IAcessoAluno, com a operação pedirAcesso(pedido), que devolve o URL do aluno
// Adaptee: MotorAtividade, com a operação abrirAtividade(paginaAlvo, bugsAtivos)
const { MotorAtividade } = require('./motorAtividade');

// Adapter: recebe o pedido no formato da Inven!RA e traduz-o para a operação do MotorAtividade
class AdaptadorInvenRA {
  constructor(urlBase, motor = new MotorAtividade()) {
    this.urlBase = urlBase;
    // Composição: guarda uma referência para o Adaptee em vez de herdar dele
    this.motor = motor;
  }

  // Operação do Target, chamada pelo Servidor HTTP (Client)
  pedirAcesso(pedido) {
    const { paginaAlvo, bugsAtivos } = this.extrairParametros(pedido.json_params);
    // Chama o Adaptee: se a página-alvo não existir, o erro segue para o Servidor
    this.motor.abrirAtividade(paginaAlvo, bugsAtivos);
    return this.montarUrl(pedido.activityID, pedido['Inven!RAstdID'], paginaAlvo, bugsAtivos);
  }

  // Tradução do pedido: do json_params para os dois argumentos do MotorAtividade
  extrairParametros(jsonParams) {
    const params = typeof jsonParams === 'string' ? JSON.parse(jsonParams) : (jsonParams || {});
    const paginaAlvo = params.pagina_alvo || 'loja-checkout';
    const bugsAtivos = Array.isArray(params.bugs_ativos)
      ? params.bugs_ativos.join(',')
      : (params.bugs_ativos || 'validacao,calculo,mensagens,interface');
    return { paginaAlvo, bugsAtivos };
  }

  // Tradução da resposta: o URL leva o que é preciso para registar as analíticas do aluno
  montarUrl(activityID, stdID, paginaAlvo, bugsAtivos) {
    const consulta = new URLSearchParams({
      activityID,
      stdID,
      pagina_alvo: paginaAlvo,
      bugs_ativos: bugsAtivos
    });
    return `${this.urlBase}/atividade?${consulta}`;
  }
}

module.exports = { AdaptadorInvenRA };
