# Especificação — E-commerce multi-loja com microfrontend de catálogo

## Status e propósito

**Status:** proposta de estudo; requisitos e decisões abertas abaixo precisam
ser confirmados por Maria antes de virarem compromissos de implementação.

Esta trilha orienta o estudante a evoluir a aplicação Angular existente para
uma experiência de e-commerce configurável por loja, com um shell e um
microfrontend de catálogo carregado em runtime. O objetivo é aprender por
etapas pequenas: o estudante implementa, recebe orientação e revisão, e não
recebe uma solução completa pronta.

## Contexto verificado

- O repositório Angular fica em `NDL-front/ndl-front/`. A aplicação tem uma
  rota inicial que renderiza `features/home`; `app.config.ts` registra o
  roteador. A Home atual é mínima.
- O código inspecionado tem `features`, mas ainda não tem diretórios `core` ou
  `shared`. O README os propõe como estrutura, não como estrutura já existente.
- A aplicação declara Angular 21.2, TypeScript 5.9, SCSS e Vitest no
  `package.json`. Ainda não há implementação nem ferramenta de microfrontend
  identificada. Compatibilidade de qualquer alternativa precisa ser avaliada
  antes de escolher biblioteca ou versão.
- No backend vizinho, `ProductSkuController` declara `GET /product/sku`,
  `cursor` opcional e `size` com padrão 15 e limites 1–50. O formatter monta
  `{ data, nextCursor }`; o DTO inclui `name`, `price`, `available` e
  `thumbnailUrl`, entre outros campos. Há teste de persistência que espera
  `thumbnailUrl` nulo.
- Essa leitura estática não confirma que o backend esteja rodando, que
  `localhost:8080` esteja disponível, que existam dados, qual seja a política de
  CORS/autorização, nem que haja suporte a tenant/loja no endpoint. Uma busca
  no código Java por termos de tenant/loja não encontrou evidência; isso não
  prova ausência em todo o sistema.

## Objetivo

Construir, de forma incremental, uma aplicação em que:

1. Um **shell** apresenta navegação e uma página inicial personalizada para a
   loja selecionada.
2. A navegação disponibiliza o catálogo como uma parte separada, carregada em
   runtime e produzida por build independente do shell.
3. O catálogo pode consultar o contrato do NDL, exibir produtos e representar
   claramente carregamento, lista vazia e falha.
4. As decisões e limitações sobre seleção de loja, entrega do remote e
   isolamento de dados ficam explícitas e verificáveis.

## Escopo proposto

- Aprender o fluxo atual de uma aplicação Angular standalone: bootstrap,
  componente, template, configuração de rotas e testes.
- Evoluir a rota inicial para um shell com navegação acessível e rotas claras
  para início e catálogo.
- Demonstrar personalização com pelo menos duas configurações de loja de
  exemplo. A origem dessas configurações não está definida; exemplos locais
  servem apenas para estudo até Maria confirmar a fonte real.
- Avaliar, sem assumir dependências, uma fronteira de microfrontend que permita
  builds independentes e carregamento em runtime.
- Integrar o catálogo ao endpoint e contrato confirmados, preservando a
  paginação por cursor.
- Verificar estados de falha, acessibilidade, compatibilidade e limites de
  segurança antes de considerar qualquer uso real.

## Fora de escopo nesta trilha

- Checkout, pagamentos, carrinho, inventário, gestão de lojas ou administração
  de conteúdo, a menos que Maria os acrescente como requisitos.
- Criar autenticação, autorização ou identidade de loja no frontend por
  suposição.
- Declarar que uma rota, configuração de UI ou filtro no navegador isola dados
  de lojas. Isolamento precisa ser imposto e testado no backend.
- Escolher de antemão Module Federation, Web Components, iframe, biblioteca,
  versão, hospedagem ou protocolo de publicação.
- Alterar o backend como se o endpoint suportasse tenancy. Mudanças necessárias
  no contrato ou no isolamento são dependências a discutir com Maria e com a
  equipe responsável pelo backend.

## Requisitos observáveis propostos

### Experiência e navegação

- O shell oferece navegação por teclado entre início e catálogo, indica a
  localização atual e funciona sem mouse.
- A página inicial exibe nome, apresentação e informações que Maria definir
  para a loja selecionada.
- Dois exemplos de loja permitem verificar visualmente que os dados de
  apresentação variam sem duplicar a página inteira.
- Rotas desconhecidas e falhas ao abrir uma área têm uma resposta compreensível
  e não deixam o shell inutilizável.

### Catálogo e integração HTTP

- O catálogo apresenta nome, preço e disponibilidade conforme o contrato
  confirmado; a miniatura é opcional e sua ausência não quebra o layout.
- O consumidor segue `nextCursor` para solicitar mais itens; não pressupõe
  `totalElements` ou `totalPages`, pois não aparecem no contrato inspecionado.
- Carregamento, resultado vazio, erro de rede/HTTP e carregamento de próxima
  página têm estados distinguíveis e mensagens úteis. Falha não é apresentada
  como lista vazia.
- O catálogo continua utilizável quando a API não responde, com opção de tentar
  novamente quando isso fizer sentido.
- O endereço da API não fica espalhado nos componentes. A estratégia de
  ambiente/proxy/CORS será escolhida após verificar os ambientes disponíveis.

### Microfrontend e resiliência

- O catálogo precisa ser um artefato/build independente e ser buscado ou
  resolvido em runtime. `loadChildren`/lazy loading dentro do mesmo build pode
  melhorar carregamento, mas, sozinho, **não comprova microfrontend**.
- A verificação registra evidência do build independente e da carga real do
  remote (por exemplo, requisição do artefato remoto na aba Network ou log de
  bootstrap remoto), não apenas de uma rota lazy.
- Se a origem ou o artefato remoto falhar, o shell permanece navegável e mostra
  um estado de indisponibilidade, sem tela em branco nem erro silencioso.
- O estudante documenta os trade-offs da fronteira escolhida, seu acoplamento
  ao Angular, compatibilidade de runtime e implicações de implantação antes de
  adicionar dependências.

### Acessibilidade e segurança

- Estrutura semântica, rótulos acessíveis, foco visível, ordem de tabulação e
  mensagens de erro perceptíveis são verificados manualmente e por testes
  adequados ao projeto.
- O contrato de tenant/loja e a autorização do backend são pendências
  bloqueantes para uso real multi-loja. Testes no frontend não substituem
  autorização no servidor; esconder ou filtrar produtos no cliente não isola
  dados.
- A origem e a política de confiança dos remotes devem ser avaliadas: código
  carregado no navegador pode executar com privilégios da aplicação. Um
  microfrontend não é, por si só, uma sandbox de segurança.

## Arquitetura de referência (a validar)

- **Shell Angular:** composição visual, seleção/resolução da loja conforme
  decisão de produto, rotas, navegação e tratamento de falha do remote.
- **Configuração de loja:** contrato mínimo para apresentação e navegação.
  Começar com exemplos locais é uma hipótese de aprendizado, não uma decisão
  sobre a fonte de verdade de produção.
- **Microfrontend de catálogo:** propriedade da área de catálogo e de sua
  experiência; consumido pelo shell por um mecanismo runtime ainda a escolher.
- **Acesso HTTP do catálogo:** contrato de cliente separado da apresentação
  visual; mantém endpoint/base URL configuráveis e interpreta cursor e estados
  de resposta.
- **Backend NDL:** fonte dos dados de catálogo. Deve confirmar suporte a
  escopo de loja, autorização, CORS e contrato antes de qualquer expectativa de
  produção.

### Trade-offs a discutir no spike

| Alternativa a investigar | Vantagem potencial | Custo/risco a avaliar |
|---|---|---|
| Module Federation ou mecanismo equivalente | Integração entre aplicações e possibilidade de compartilhar dependências | Dependência e compatibilidade Angular/CLI/build; versionamento, resolução do remote e falha em runtime |
| Web Component/custom element | Fronteira baseada em API do navegador e consumo relativamente independente do framework | Contrato de eventos/atributos, estilos, ciclo de vida, acessibilidade e estratégia de build |
| Lazy loading no mesmo app | Simples e usa o roteador existente | Mesmo artefato e ciclo de release; não satisfaz, sozinho, a independência de build/runtime solicitada |
| iframe | Separação de documento e origem pode oferecer uma fronteira mais forte | Integração visual/acessível, comunicação, autenticação e navegação mais complexas; não presumir como solução |

Nenhuma alternativa é aprovada por esta tabela. Comparar primeiro com a versão
real do Angular CLI, os requisitos de implantação e a capacidade operacional.

## Decisões abertas — retornar a Maria

1. Como a loja é escolhida e identificada: domínio/subdomínio, segmento de URL,
   seleção explícita ou outro mecanismo? Qual deve acontecer em URL inválida?
2. Quais campos, conteúdo, tema e comportamento podem variar entre lojas?
3. De onde vêm configurações de loja (backend, configuração de build ou outra
   fonte) e quem as administra?
4. Os catálogos são compartilhados entre lojas ou cada loja tem catálogo
   próprio? O backend precisa filtrar/autorizar por loja? Qual identificador e
   regra de isolamento?
5. O endpoint `GET /product/sku` já é o contrato pretendido para esse catálogo?
   Existe filtro por loja/tenant, autenticação, autorização e política de
   disponibilidade?
6. Qual é a origem real do serviço por ambiente? Há proxy de desenvolvimento,
   CORS configurado, ambientes de staging e limites de tamanho/paginação?
7. Onde os remotes serão hospedados, como suas URLs são publicadas/atualizadas e
   quais origens podem ser confiáveis? O shell precisa tolerar versões
   diferentes do remote?
8. Qual suporte de navegadores, viewport e comportamento de fallback é
   necessário?

Até essas respostas chegarem, os exemplos de loja, a base `localhost:8080` e
qualquer fronteira técnica são hipóteses explícitas e provisórias.

## Fluxo de aprendizagem e revisão

1. **Maria (analyst):** esclarece requisitos, resolve perguntas abertas e
   confirma critérios.
2. **Wilson (arquiteto):** organiza arquitetura, trade-offs, dependências e
   tarefas pequenas; encaminha lacunas a Maria.
3. **Guanabara (implementação/mentoria):** orienta o estudante passo a passo e
   revisa o que ele implementar; não entrega a aplicação pronta.
4. **Carla (QA):** transforma os critérios em cenários, verifica evidências,
   acessibilidade e falhas e relata pendências.

O estudante implementa. Antes de cada etapa, pode pedir explicação e dicas;
depois, compartilha a implementação para revisão. Não criar issues externas
como parte desta trilha.

## Critério de conclusão

A trilha só pode ser considerada concluída quando os critérios de produto
confirmados por Maria forem atendidos; o catálogo comprovar build independente
e carregamento runtime; estados de serviço/remote indisponíveis e lista vazia
estiverem verificados; testes e acessibilidade tiverem evidências; e a equipe
responsável pelo backend confirmar e validar autorização/isolamento de dados por
loja para qualquer uso real. Uma demonstração local não é evidência de
segurança nem de disponibilidade de produção.
