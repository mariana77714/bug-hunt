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
| Atividade (endereço devolvido pelo deploy) | GET | `/atividade?pagina_alvo=<id>&bugs_ativos=<tipos>` |

O serviço "Provide activity", em que a Inven!RA envia por POST o identificador do aluno e os parâmetros de configuração, ainda não está implementado. Até lá, a página-alvo e os tipos de bug ativos são indicados no próprio endereço de `/atividade` (por omissão: `loja-checkout` com os quatro tipos).

Aberto no navegador (GET), o endereço `/analytics` mostra uma página de teste que envia o pedido POST e apresenta a resposta.

## Padrão de criação: Factory Method

A preparação da página-alvo usa o padrão Factory Method (Gamma et al., 1995), na variante parametrizada.

| Participante | No Bug Hunt |
|---|---|
| Product | `Bug` (`src/bugs.js`) |
| ConcreteProduct | `BugValidacao`, `BugCalculo`, `BugMensagens`, `BugInterface` (`src/bugs.js`) |
| Creator | `PreparadorPagina` (`src/preparadorPagina.js`), com o factory method `criarBug(entrada)` |

O `PreparadorPagina` lê o catálogo da página-alvo e, para cada bug de um tipo ativo, chama `criarBug(entrada)`: o tipo da entrada decide a classe concreta. Depois chama `plantar(pagina)`, sem conhecer a classe do bug.

## Correspondência com o diagrama de componentes

| Componente | Ficheiro | Estado |
|---|---|---|
| ServicoConfiguracao | `src/configuracao.js`, `views/config.html` | implementado |
| GestorInstancias | `src/instancias.js` | deploy implementado, em memória; acesso do aluno por fazer |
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
- `src/instancias.js` - registo das instâncias criadas no deploy
- `src/motorAtividade.js` - abre a atividade e delega no PreparadorPagina
- `src/preparadorPagina.js` - Creator do Factory Method: cria e planta os bugs
- `src/bugs.js` - Product e ConcreteProducts (os quatro tipos de bug)
- `src/repositorio.js` - catálogo de bugs de cada página-alvo
- `src/analiticas.js` - lista de analíticas e dados de exemplo
- `views/` - páginas HTML (página inicial, configuração e teste das analíticas)

Autora: Mariana Siqueira
