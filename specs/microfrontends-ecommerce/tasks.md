# Tarefas — Portfólio profissional com microfrontend de loja

Tarefas didáticas, pequenas e ordenadas. O estudante implementa, Guanabara
orienta/revisa e Carla verifica. As tarefas não são issues externas.

## MFE-00 — Fechar escopo do protótipo

**Status:** concluído quanto ao escopo de estudo. Pendências de conteúdo e de
integração real estão registradas e não são tratadas como decisões confirmadas.

**Decisões registradas:**

- Portfólio de **Adelita Duanra Arnaud**, apresentada como farmacêutica.
- Seções: Início, Sobre, Formação, Serviços, Método e Contatos.
- Sidebar fixa no desktop e recolhível no celular; inclui ícones de WhatsApp e
  Instagram como contatos e acesso à mini loja, sem link de navegação para
  `/contatos`. O usuário informou que testou o WhatsApp e confirmou o Instagram.
- A rota/página `/contatos` existente não foi explicitamente solicitada para
  remoção e não deve ser alterada.
- Loja de demonstração com produtos e consulta como ofertas distintas. O
  catálogo começa com produtos fictícios de farmácia de manipulação, como
  vitamina D, sem doses ou promessas terapêuticas inventadas.
- A área de consultas é separada, apresenta calendário/horários demonstrativos
  e oferece **Solicitar agendamento**. O backend deverá validar disponibilidade
  e solicitações simultâneas em qualquer uso real.
- A consulta custa R$ 350,00 por 90 minutos. A regra informada prevê pagamento
  inicial não reembolsável de 30% (R$ 105,00), sem cobrança no protótipo.
- Pagamento real ficará a cargo de outro serviço no repositório NDL; contrato
  de integração ainda pendente. O protótipo não processa pagamentos.
- Identidade visual do protótipo: verde-oliva, branco e bege.
- Usar a foto aprovada. Os contatos por WhatsApp e Instagram foram
  confirmados pelo usuário; a aprovação do conteúdo profissional antes da
  publicação continua necessária.
- Loading somente durante espera real, sem atraso artificial em toda navegação.
- O microfrontend continua obrigatório como objetivo de aprendizado; tecnologia
  e hospedagem serão avaliadas no spike.

**Pendências:** detalhes finais de serviços e produtos, aprovação do conteúdo
profissional, contratos de agenda e pagamento, publicação do remote e requisitos
de produção. Ver `spec.md`; não inventar valores ou integrações.

**Aceite:** decisões do protótipo e pendências estão distintas; a proposta
anterior de multi-loja foi removida dos artefatos.

## MFE-01 — Entender a aplicação e criar o shell

**Objetivo:** compreender bootstrap/roteador e fazer a aplicação renderizar um
shell que abriga o portfólio sem interromper o app atual.

**Aprender:** standalone components, `Routes`, `RouterOutlet`, composição de
componentes e responsabilidade de layout.

**Passos orientados:**

1. Ler `src/main.ts`, `src/app/app.ts`, `app.html`, `app.config.ts`,
   `app.routes.ts` e a feature Home. Desenhar o fluxo de inicialização em suas
   palavras.
2. Planejar qual componente possui layout persistente e qual área troca com a
   rota. Partir da estrutura existente; não criar `core`/`shared` só para
   corresponder ao README.
3. Fazer a raiz apresentar o shell e colocar a Home dentro da área de rota.
4. Criar/ajustar o teste mais próximo para comprovar shell e Home.

**Arquivos prováveis:** `NDL-front/ndl-front/src/app/app.routes.ts`,
`app.ts`/`app.html`/`app.scss`, novos arquivos de shell apenas se a
responsabilidade exigir, e testes correspondentes.

**Verificação:** teste focado; depois `npm test -- --watch=false` e
`npm run build`, no diretório `NDL-front/ndl-front`.

**Aceite:** a rota inicial continua mostrando a Home dentro do shell e não há
regressão na inicialização.

**Dependências:** MFE-00.  
**Avance quando:** estudante explica o ponto de composição do shell e por que a
Home não deve possuir o roteador global.

## MFE-02 — Criar rotas e sidebar acessível

**Objetivo:** oferecer navegação para portfólio, consultas e loja, com sidebar
responsiva e estado atual identificável.

**Aprender:** `RouterLink`, rota ativa, semântica de navegação, foco e teclado.

**Passos orientados:**

1. Criar destinos claros para Início, Sobre, Formação, Serviços, Método,
   Consultas e Loja, com placeholders explícitos onde necessário. Não criar
   link de navegação para `/contatos`; preservar a rota/página existente sem
   alterá-la.
2. Manter a sidebar fixa em desktop e operável/recolhível em viewport estreito.
3. Representar os contatos confirmados de WhatsApp e Instagram com ícones, sem
   criar link de navegação para `/contatos` ou redirecionar a pessoa para uma
   conta de terceiros.
4. Testar navegação por links, indicador de rota atual, foco visível e rota
   desconhecida.

**Verificação:** testes de rotas/componentes; inspeção manual com
Tab/Shift+Tab e Enter; build.

**Aceite:** links funcionam sem mouse, localização atual não depende apenas de
cor e a sidebar permanece utilizável em telas estreitas.

**Dependências:** MFE-01.  
**Avance quando:** a navegação é compreensível por teclado e tecnologia
assistiva.

## MFE-03 — Apresentar o conteúdo profissional

**Status:** implementação do protótipo concluída. O usuário aprovou o visual
no celular e no computador. A foto foi aprovada; o conteúdo profissional ainda
depende de aprovação antes de publicação.

**Objetivo:** estruturar o portfólio com conteúdo aprovado e placeholders
temporários identificados.

**Aprender:** composição de páginas, conteúdo vs. apresentação e estados de
placeholder.

**Passos orientados:**

1. Organizar as seções acordadas: Início, Sobre, Formação, Serviços, Método e
   Contatos.
2. Usar o nome **Adelita Duanra Arnaud** e a descrição farmacêutica fornecida.
   Não acrescentar o título “Dra.” nem credenciais, serviços ou resultados
   clínicos não confirmados.
3. Usar a foto aprovada. Os ícones de WhatsApp e Instagram são contatos
   confirmados; não criar links falsos para perfis de terceiros.
4. Aplicar a paleta aprovada do protótipo: verde-oliva, branco e bege.
5. Informar o preço de R$ 350,00 por 90 minutos; manter detalhes específicos
   de serviços como pendências, sem inventá-los.

**Verificação:** testes de renderização; revisão do conteúdo comparado com as
informações fornecidas; inspeção visual; build.

**Aceite:** seções e dados aprovados são exibidos sem apresentar placeholders
como informação real.

**Dependências:** MFE-00 e MFE-01; navegação de MFE-02 recomendada.

## MFE-04 — Spike: provar build independente e carga em runtime

**Status:** pendente. A implementação pronta anterior foi retirada
intencionalmente para que o estudante realize a etapa; não há prova remota atual.
Revisão arquitetural por Wilson pendente.

**Objetivo:** selecionar, com evidência, uma fronteira de microfrontend viável
para shell e mini loja.

**Aprender:** build/deploy independente, contrato de integração,
compartilhamento/versionamento e diferença entre lazy route e remote runtime.

**Passos orientados:**

1. Comparar pelo menos duas alternativas aplicáveis, incluindo compatibilidade
   com Angular 21.2/Angular CLI, build, operação, acessibilidade e falhas.
2. Verificar documentação e configuração concreta antes de propor biblioteca
   ou versão. Não instalar pacote durante a avaliação.
3. Fazer protótipo mínimo somente após autorização de implementação: dois
   builds/artefatos separados e resolução da loja em runtime.
4. Confirmar no Network/log de bootstrap que o remote é carregado e não está
   embutido no bundle do shell.
5. Registrar decisão, limitações, publicação/atualização da URL e riscos.

**Verificação:** builds separados reproduzíveis, inspeção dos artefatos e
evidência de request/resolução runtime. Lazy loading no mesmo build não passa.

**Aceite:** builds independentes e carga runtime demonstrados; escolha
compatível e justificada.

**Dependências:** MFE-01 a MFE-03.  
**Avance quando:** Wilson aprova a fronteira e seus trade-offs; se nenhuma
opção for compatível, retornar à decisão.

## MFE-05 — Tratar indisponibilidade do microfrontend

**Status:** pendente. A integração e os testes do loader anterior foram
retirados intencionalmente para implementação pelo estudante.

**Objetivo:** manter o shell utilizável se o remote falhar, demorar ou não
corresponder ao contrato.

**Passos orientados:**

1. Listar URL inválida, rede indisponível, timeout, bootstrap rejeitado e
   incompatibilidade.
2. Isolar a integração no ponto acordado e mostrar fallback dentro da área da
   loja, sem substituir o shell por tela vazia.
3. Simular falhas sem depender de origem remota externa nos testes.

**Verificação:** testes para sucesso, rejeição, timeout e recuperação; simulação
manual de URL indisponível; shell ainda navegável.

**Aceite:** indisponibilidade é comunicada; não é confundida com catálogo vazio
nem inutiliza a navegação global.

**Dependências:** MFE-04.

## MFE-06 — Criar loja demonstrativa e carrinho

**Status:** pendente. Catálogo e carrinho anteriores foram retirados
intencionalmente; `/loja` contém apenas um placeholder local para o estudante.

**Objetivo:** demonstrar compra de produtos sem cobrança real.

**Passos orientados:**

1. Criar catálogo fictício de produtos de farmácia de manipulação, começando
   por um exemplo de vitamina D.
2. Permitir consultar detalhes, adicionar/remover itens, alterar quantidades e
   visualizar total demonstrativo.
3. Simular a finalização sem processar pagamento, coletar cartão ou indicar
   sucesso de pagamento real.
4. Identificar catálogo, preços e imagens como dados de demonstração. Não
   inventar dosagens nem alegações terapêuticas.
5. Deixar a integração do serviço de pagamento NDL para tarefa futura, depois
   que seu contrato for confirmado.

**Verificação:** testes de carrinho e finalização simulada; build; confirmar
ausência de chamada de pagamento real.

**Aceite:** fluxo demonstrativo de compra funciona e não se apresenta como
transação real.

**Dependências:** MFE-04 para a fronteira runtime da loja. O pagamento real
permanece fora desta tarefa e depende de contrato futuro.

## MFE-07 — Criar calendário e solicitação de consulta

**Status:** calendário demonstrativo implementado; permite selecionar data e
horário. O botão apenas exibe uma mensagem de funcionalidade em construção,
com ou sem seleção; não envia dados, cria solicitação/reserva nem abre o
WhatsApp. Testes cobrem calendário, mensagem e reinício da seleção. A regra de
pagamento inicial não reembolsável de 30% (R$ 105,00) é textual, sem cobrança.

**Objetivo:** permitir escolher horários demonstrativos e comunicar que a
funcionalidade de solicitação está em construção, sem realizar uma solicitação
ou afirmar que o agendamento foi reservado.

**Passos orientados:**

1. Criar uma área separada da loja de produtos, com calendário e janelas
   demonstrativas de duas horas (10:00–12:00, 14:00–16:00 e 18:00–20:00),
   distintas da duração de 90 minutos da consulta.
2. Permitir escolher data/horário e usar a ação **Solicitar agendamento** para
   exibir a mensagem de funcionalidade em construção, mesmo sem seleção.
3. Não enviar dados, criar solicitação/reserva, abrir WhatsApp automaticamente
   ou iniciar pagamento.
4. Registrar a regra do pagamento inicial não reembolsável de 30% (R$ 105,00)
   sobre a consulta de R$ 350,00, sem realizar cobrança.
5. Documentar que o backend deve validar a disponibilidade e solicitações
   simultâneas. O frontend mostra o resultado e não é autoridade da reserva.
6. Planejar a integração com o serviço NDL de pagamento só após confirmar os
   contratos e a ordem entre validação do horário e pagamento.

**Verificação:** testes da mensagem com e sem seleção, seleção de horário e
reinício ao trocar de data; inspeção por teclado; build; conferir que nenhum
dado é enviado e nenhuma reserva é criada.

**Aceite:** a interface mantém o calendário demonstrativo e informa que a
funcionalidade está em construção; não envia nem reserva dados. Conflito real
é responsabilidade do backend.

**Dependências:** MFE-02 e MFE-00. Serviço de agenda é pendência e não bloqueia
o protótipo demonstrativo.

## MFE-08 — Revisar qualidade, acessibilidade e limites de integração

**Status:** pendente para a solução completa, incluindo MFE-04/05/06. As
observações históricas abaixo não certificam acessibilidade nem publicação.

**Evidências da entrega:**

- Chrome com builds de produção: viewport desktop de 1280px e móvel de 390px,
  sem overflow horizontal; navegação por seção e fechamento do menu móvel.
- Teclado: seleção de dia exercitada no calendário.
- Efeitos (opção 3 aprovada pelo usuário): fade simples por seção e DNA distante,
  substituindo o fundo de gradientes anterior. Chrome confirmou opacidade de
  0 para valor intermediário e 1 e deslocamento do DNA. Posteriormente, o usuário
  solicitou remover a pausa e aumentar visibilidade/velocidade: ciclos de 8s,
  amplitude de 48px e opacidade de 18%. Redução de movimento é preservada.
  Sem pausa, a animação contínua exige revisão frente a WCAG 2.2.2 antes de
  publicação acessível.
- Hierarquia de títulos das seções incorporadas corrigida; rótulos e mensagens
  de simulação presentes. Revisão completa com leitor de tela/Carla pendente.
- Contratos reais, disponibilidade concorrente, conteúdo profissional e
  publicação continuam pendentes; não houve integração de pagamento ou agenda.

**Objetivo:** verificar o fluxo completo e separar demonstração local de
garantias dos serviços reais.

**Passos orientados:**

1. Revisar portfólio, rotas, sidebar, remote/fallback, catálogo/carrinho e
   solicitação de consulta.
2. Fazer inspeção por teclado e ferramenta de acessibilidade disponível;
   registrar defeitos com passo de reprodução, impacto e evidência.
3. Confirmar que não há alegações de pagamento, reserva, disponibilidade,
   estoque ou integração real sem evidência.
4. Antes de produção, encaminhar aos responsáveis as validações de preço,
   conteúdo, agenda concorrente e contrato de pagamento.
5. Executar `npm test -- --watch=false` e `npm run build` e registrar
   literalmente os resultados, sem afirmar sucesso se não executados.

**Aceite:** critérios do protótipo têm evidência; pendências de produção
continuam explícitas. Sem contratos e validação de backend, declarar que
pagamento e agenda reais não estão prontos.

**Dependências:** MFE-02 a MFE-07 conforme escopo efetivamente implementado.
