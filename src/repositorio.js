// Repositorio: guarda o catálogo de bugs de cada página-alvo.
// Nesta fase os dados estão em memória; mais tarde passam para a base de dados.
const catalogoBugs = {
  'loja-checkout': [
    { id: 'LC1', tipo: 'validacao', descricao: 'O código postal aceita letras' },
    { id: 'LC2', tipo: 'calculo', descricao: 'O IVA é arredondado para baixo no total' },
    { id: 'LC3', tipo: 'calculo', descricao: 'Os portes são cobrados duas vezes acima de 50 €' },
    { id: 'LC4', tipo: 'mensagens', descricao: 'Pagamento recusado mostra só "Ocorreu um erro"' },
    { id: 'LC5', tipo: 'interface', descricao: 'O botão "Pagar" não fica desativado durante o envio' }
  ],
  'formulario-inscricao': [
    { id: 'FI1', tipo: 'validacao', descricao: 'Um email sem @ é aceite' },
    { id: 'FI2', tipo: 'validacao', descricao: 'A data de nascimento pode ser no futuro' },
    { id: 'FI3', tipo: 'mensagens', descricao: 'O erro da password aparece por baixo do campo do email' },
    { id: 'FI4', tipo: 'interface', descricao: 'A tecla Tab salta o campo do telefone' }
  ],
  'simulador-credito': [
    { id: 'SC1', tipo: 'calculo', descricao: 'A prestação ignora a TAEG' },
    { id: 'SC2', tipo: 'calculo', descricao: 'Um prazo de 0 meses dá erro de divisão' },
    { id: 'SC3', tipo: 'validacao', descricao: 'Um montante negativo é aceite' },
    { id: 'SC4', tipo: 'mensagens', descricao: 'Não há aviso quando o montante passa o limite' }
  ]
};

// lerCatalogo(paginaAlvo): devolve as entradas do catálogo dessa página-alvo
function lerCatalogo(paginaAlvo) {
  const entradas = catalogoBugs[paginaAlvo];
  if (!entradas) throw new Error(`Página-alvo desconhecida: ${paginaAlvo}`);
  return entradas;
}

module.exports = { lerCatalogo };