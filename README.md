# Bug Hunt

Activity Provider para a plataforma Inven!RA, desenvolvido no âmbito da UC Arquitetura e Padrões de Software (MEIW, UAb/UTAD).

Na atividade Bug Hunt, o aluno explora uma página-alvo com bugs plantados e submete um relatório por cada bug encontrado. Nesta fase o serviço responde aos pedidos da Inven!RA e prepara a página-alvo com os bugs escolhidos pelo formador, usando dados de exemplo.

## Serviços

| Pedido | Método | Caminho |
|---|---|---|
| Página de configuração (config_url) | GET | `/config` |
| Parâmetros de configuração (json_params_url) | GET | `/json-params` |
| Deploy da atividade (user_url) | GET | `/deploy?activityID=<id>` |
| Analíticas da atividade (analytics_url) | POST | `/analytics` com `{"activityID": "<id>"}` |
| Lista de analíticas (analytics_list_url) | GET | `/analytics-list` |
| Acesso do aluno (endereço devolvido pelo deploy) | POST | `/atividade?activityID=<id>` com `{"activityID", "Inven!RAstdID", "json_params"}` |
| Página da atividade (URL devolvido ao aluno) | GET | `/atividade?activityID=<id>&stdID=<aluno>&pagina_alvo=<id>&bugs_ativos=<tipos>` |

Quando um aluno entra na atividade, a Inven!RA faz POST ao endereço devolvido pelo deploy, com o identificador da instância, o identificador do aluno e os parâmetros de configuração. O Bug Hunt regista o aluno na instância e responde com o URL para onde a Inven!RA redireciona o aluno. Esse URL abre a página da atividade (GET), que também pode ser aberta diretamente indicando a página-alvo e os tipos de bug no endereço (por omissão: `loja-checkout` com os quatro tipos).

Aberto no navegador (GET), o endereço `/analytics` mostra uma página de teste que envia o pedido POST e apresenta a resposta.

## Padrão de criação: Factory Method

A preparação da página-alvo usa o padrão Factory Method (Gamma et al., 1995), na variante parametrizada.

| Participante | No Bug Hunt |
|---|---|
| Product | `Bug` (`src/bugs.js`) |
| ConcreteProduct | `BugValidacao`, `BugCalculo`, `BugMensagens`, `BugInterface` (`src/bugs.js`) |
| Creator | `PreparadorPagina` (`src/preparadorPagina.js`), com o factory method `criarBug(entrada)` |

O `PreparadorPagina` lê o catálogo da página-alvo e, para cada bug de um tipo ativo, chama `criarBug(entrada)`: o tipo da entrada decide a classe concreta. Depois chama `plantar(pagina)`, sem conhecer a classe do bug.

## Padrão de estrutura: Adapter

O pedido de acesso do aluno usa o padrão Adapter (Gamma et al., 1995), na versão de adaptador de objeto. A Inven!RA envia um pedido com três campos, em que a configuração chega dentro do `json_params`; o `MotorAtividade`, que já existia, espera dois argumentos e não conhece a instância nem o aluno. O adaptador liga os dois sem alterar nenhum deles.

| Participante | No Bug Hunt |
|---|---|
| Client | Servidor HTTP (`server.js`), na rota `POST /atividade` |
| Target | `IAcessoAluno`, com a operação `pedirAcesso(pedido)`, que devolve o URL do aluno |
| Adapter | `AdaptadorInvenRA` (`src/adaptadorInvenRA.js`), com `extrairParametros(json_params)` e `montarUrl(...)` |
| Adaptee | `MotorAtividade` (`src/motorAtividade.js`), com `abrirAtividade(paginaAlvo, bugsAtivos)`, sem alterações |

O adaptador guarda uma referência para o `MotorAtividade` em vez de herdar dele. Extrai a página-alvo e os tipos de bug do `json_params`, chama `abrirAtividade` para confirmar que a configuração é válida e monta o URL com o `activityID`, o identificador do aluno, a página-alvo e os tipos de bug. Se a página-alvo não existir, o Servidor responde 400 com a mensagem de erro. O registo do aluno fica no `GestorInstancias` (`registarAluno`), chamado pelo Servidor: o adaptador limita-se a traduzir o pedido.

Exemplo de pedido:

```
curl -X POST "http://localhost:3000/atividade?activityID=A1" \
  -H "Content-Type: application/json" \
  -d '{"activityID":"A1","Inven!RAstdID":"1001","json_params":{"pagina_alvo":"loja-checkout","bugs_ativos":"validacao,calculo"}}'
```

Resposta: `http://localhost:3000/atividade?activityID=A1&stdID=1001&pagina_alvo=loja-checkout&bugs_ativos=validacao%2Ccalculo`

Os diagramas de componentes e de sequência do padrão estão em `docs/diagramas/`.

## Correspondência com o diagrama de componentes

| Componente | Ficheiro | Estado |
|---|---|---|
| ServicoConfiguracao | `src/configuracao.js`, `views/config.html` | implementado |
| GestorInstancias | `src/instancias.js` | deploy e registo do aluno implementados, em memória |
| AdaptadorInvenRA | `src/adaptadorInvenRA.js` | implementado |
| MotorAtividade | `src/motorAtividade.js`, `src/preparadorPagina.js`, `src/bugs.js` | preparação da página-alvo implementada; submissão de relatórios por fazer |
| Repositorio | `src/repositorio.js` | catálogo de bugs em memória; base de dados por fazer |
| ServicoAnaliticas | `src/analiticas.js` | implementado com dados de exemplo |
| AtribuidorPaginas | - | por fazer |
| ComparadorRelatorios | - | por fazer |

As páginas-alvo de exemplo são a loja online (checkout, que reúne o carrinho e o cálculo do IVA), o formulário de inscrição e o simulador de crédito.

## Executar localmente

Requer Node.js 18 ou superior. Não tem dependências externas.

```
npm start
```

O servidor fica disponível em `http://localhost:3000`.

## Estrutura

- `server.js` - receção dos pedidos e encaminhamento para cada serviço
- `src/configuracao.js` - lista de parâmetros e leitura da página de configuração
- `src/instancias.js` - registo das instâncias criadas no deploy e dos alunos que lhes acedem
- `src/adaptadorInvenRA.js` - Adapter: traduz o pedido de acesso da Inven!RA para o MotorAtividade
- `src/motorAtividade.js` - abre a atividade e delega no PreparadorPagina
- `src/preparadorPagina.js` - Creator do Factory Method: cria e planta os bugs
- `src/bugs.js` - Product e ConcreteProducts (os quatro tipos de bug)
- `src/repositorio.js` - catálogo de bugs de cada página-alvo
- `src/analiticas.js` - lista de analíticas e dados de exemplo
- `views/` - páginas HTML (página inicial, configuração e teste das analíticas)
- `docs/diagramas/` - diagramas de componentes e de sequência dos padrões aplicados

Autora: Mariana Siqueira
