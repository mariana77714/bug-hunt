// Registo das instâncias criadas no deploy (user_url).
// Para já "fica em memória", posteriormente passa para a base de dados.

const instancias = new Map();

function registarInstancia(activityID) {
  if (!instancias.has(activityID)) {
    instancias.set(activityID, { activityID, criadaEm: new Date().toISOString(), alunos: [], resultados: [] });
  }
  return instancias.get(activityID);
}

// Regista o aluno na instância quando a Inven!RA lhe dá acesso à atividade.
// Se a instância ainda não existir (por exemplo, depois de o servidor reiniciar), é criada.
function registarAluno(activityID, stdID) {
  const instancia = registarInstancia(activityID);
  if (!instancia.alunos.includes(stdID)) {
    instancia.alunos.push(stdID);
  }
  return instancia;
}

function obterInstancia(activityID) {
  return instancias.get(activityID);
}

module.exports = { registarInstancia, registarAluno, obterInstancia };
