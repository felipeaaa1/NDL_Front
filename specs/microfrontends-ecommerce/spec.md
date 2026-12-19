# Especificação — Portfólio profissional com microfrontend de loja

## Status e propósito

**Status:** escopo do protótipo de estudo esclarecido com Maria. Pendências
comerciais e integrações reais estão identificadas abaixo e não devem ser
inventadas durante a implementação. O estudante implementa; os agentes apoiam
com orientação, arquitetura e revisão.

Esta trilha evolui a aplicação Angular existente para um portfólio profissional
com uma mini loja independente carregada em runtime. A loja demonstra compra de
produtos e há uma área separada para solicitar consultas farmacêuticas. O
microfrontend continua sendo um objetivo de aprendizado; a tecnologia ainda
não foi escolhida.

## Contexto verificado

- A aplicação Angular está em `NDL-front/ndl-front/`, usa Angular 21.2,
  TypeScript 5.9, SCSS e Vitest. O shell apresenta portfólio em rolagem contínua
  e Consultas com calendário demonstrativo. `/loja` contém apenas um componente
  local em construção. A implementação pronta de MFE-04/05/06 foi retirada
  intencionalmente; essas etapas aguardam implementação pelo estudante.
- O material profissional fornecido pelo usuário identifica **Adelita Duanra
  Arnaud**, farmacêutica, CRF-CE 4228, com formação em Ciências Farmacêuticas e
  mestrado em Imunologia Básica e Aplicada. A profissional atende em Fortaleza
  e também remotamente. Esses dados foram fornecidos para orientar o protótipo
  e devem ser aprovados pela profissional antes de publicação.
- A aplicação do portfólio não processará pagamentos. O usuário informou que
  o pagamento será tratado por outro serviço no repositório NDL; contrato,
  disponibilidade e integração desse serviço ainda não foram verificados.
- Não existe serviço de agenda confirmado. Os horários do protótipo serão
  demonstrativos; disponibilidade e conflito de solicitações precisam ser
  validados por um backend antes de um agendamento real.

## Objetivo

Construir, de forma incremental, uma experiência em que:

1. Um shell apresenta o portfólio de Adelita Duanra Arnaud e navegação acessível.
2. Uma mini loja de produtos e suas funcionalidades de compra é produzida em
   build independente e carregada pelo shell em runtime.
3. Uma área separada permite escolher uma data/horário demonstrativo e
   **solicitar** uma consulta, sem afirmar que o agendamento foi confirmado.
4. Limites entre protótipo, backend de agenda e serviço externo de pagamento
   são visíveis e não apresentados como integrações já existentes.

## Escopo do protótipo

### Portfólio

- Apresentar as seções **Início**, **Sobre**, **Formação**, **Serviços**,
  **Método** e **Contatos**.
- Usar o nome público **Adelita Duanra Arnaud** e apresentá-la como
  farmacêutica. Não usar o título “Dra.” nem credenciais adicionais sem
  confirmação explícita.
- O conteúdo de apresentação pode resumir a formação e a atuação descritas no
  material fornecido; não inventar serviços, resultados clínicos ou
  qualificações.
- A identidade visual proposta e aprovada para o protótipo usa verde-oliva,
  branco e bege, com estilo moderno, elegante e acolhedor.
- Usar um avatar genérico temporário. A sidebar apresenta ícones de WhatsApp e
  Instagram como contatos; o usuário informou que testou o WhatsApp e confirmou
  o Instagram. Esses ícones não são links de navegação para a página `/contatos`.

### Loja de produtos

- A mini loja é uma área funcional de demonstração e inclui produtos fictícios
  de farmácia de manipulação, começando por um exemplo de vitamina D.
- Permitir visualizar produtos e detalhes, adicionar/remover itens, alterar
  quantidades, consultar o total demonstrativo e simular a finalização.
- Produtos, preços, imagens e disponibilidade fictícios devem ser identificados
  como demonstração. Não inventar dosagens, recomendações ou alegações de
  tratamento/benefício.
- Não processar pagamento nem coletar dados de cartão neste frontend. Uma futura
  integração de pagamento dependerá do serviço NDL citado pelo usuário e de
  contrato confirmado.
- O microfrontend da loja deve ter build independente e ser carregado em
  runtime. Lazy loading dentro do mesmo build não satisfaz esse objetivo.

### Consultas e solicitação de agendamento

- Oferecer atendimentos farmacêuticos individualizados, presenciais em
  Fortaleza e remotos. Detalhes de serviços específicos permanecem pendentes.
- A área de consultas é separada da loja de produtos e apresenta um calendário
  com datas e horários disponíveis. A origem dos horários no protótipo é
  demonstrativa; não existe serviço de agenda confirmado.
- No protótipo atual, Consultas integra a rolagem do portfólio, mantendo a
  rota individual. O botão de solicitação apenas exibe uma mensagem de
  funcionalidade em construção orientando o contato pelo WhatsApp.
- O clique não envia dados, cria solicitação ou reserva, nem abre o WhatsApp
  automaticamente. O calendário e a seleção de data/horário continuam
  demonstrativos.
- A ação do usuário é **Solicitar agendamento**. A interface não declara uma
  consulta confirmada somente porque um horário foi selecionado ou enviado.
- Em uso real, o backend é responsável por validar disponibilidade e solicitações
  simultâneas. O frontend apresenta a resposta, inclusive indisponibilidade.
- A regra informada é cobrar 30% do valor da consulta para confirmá-la. O valor
  da consulta está **pendente**; não calcular nem exibir um montante até que
  seja definido. Sequência de reserva e pagamento depende dos contratos dos
  serviços de backend/pagamento ainda não confirmados.
- No protótipo sem backend, o botão apresenta a mensagem de funcionalidade em
  construção independentemente de haver data/horário selecionados. Não simula
  uma solicitação, não cria reserva nem solicita pagamento.

### Navegação, responsividade e estados

- A sidebar fica fixa no desktop e recolhível no celular. Ela oferece acesso às
  seções principais, ícones de WhatsApp e Instagram para contato e mini loja;
  não oferece link de navegação para `/contatos`. A rota/página `/contatos`
  existente não faz parte desta alteração e não deve ser removida ou modificada.
- Navegação por teclado, foco visível, indicação da localização atual e
  semântica acessível são requisitos.
- Loading aparece quando houver espera real, como resolução do microfrontend ou
  operação assíncrona; não adicionar atraso artificial a cada navegação.
- Rotas desconhecidas e falhas do microfrontend têm resposta compreensível; uma
  falha da loja não deve inutilizar o shell.

## Fora de escopo

- Pagamentos reais, captura de cartão ou confirmação de pagamento neste
  frontend.
- Garantir disponibilidade ou reserva de horário sem backend de agenda.
- Gestão de estoque, catálogo real, recomendação/indicação clínica ou
  administração de produtos.
- Afirmar benefícios médicos, sugerir dosagem ou substituir orientação
  profissional.
- Escolher antecipadamente Module Federation, Web Components, iframe,
  biblioteca, versão, hospedagem ou protocolo de publicação.
- Alterar o backend ou presumir que o serviço NDL já oferece contratos de
  pagamento, agenda, reserva ou catálogo adequados.

## Requisitos observáveis

### Portfólio e navegação

- A página apresenta o nome aprovado, a atuação farmacêutica e conteúdo
  derivado do material fornecido, sem credenciais ou serviços inventados.
- A navegação entre portfólio, consultas e loja funciona por teclado e em
  viewport estreito.
- O avatar temporário é reconhecível como placeholder. Os ícones de WhatsApp e
  Instagram representam os contatos confirmados, não destinos de navegação para
  `/contatos`; nenhum link fictício leva a uma conta de terceiros.

### Loja e microfrontend

- O usuário pode explorar produtos demonstrativos, atualizar o carrinho e
  concluir uma simulação sem pagamento real.
- A ausência de dados reais não é representada como catálogo de produção.
- Há evidência de build independente e de carregamento runtime do microfrontend,
  por exemplo, artefatos distintos e request observado no navegador.
- Se o artefato remoto falhar, o shell permanece navegável e informa a
  indisponibilidade.

### Solicitação de consulta

- O calendário apresenta apenas os horários demonstrativos configurados para
  o protótipo e permite selecionar data/horário.
- O botão e as mensagens usam linguagem de solicitação; não prometem reserva
  nem confirmação sem retorno de um backend.
- A taxa de 30% é registrada como regra, mas seu cálculo permanece desabilitado
  enquanto o preço estiver pendente.
- O botão de consulta exibe a mensagem informativa tanto sem seleção quanto
  após selecionar data/horário; nenhum dos casos envia ou reserva dados.

### Acessibilidade e confiança

- Estrutura semântica, rótulos, foco visível, ordem de tabulação e mensagens
  perceptíveis são revisados por testes e inspeção manual.
- Dados profissionais, foto, contato, serviços e conteúdo de saúde precisam de
  aprovação da profissional antes de publicação.
- O frontend não é autoridade para disponibilidade de agenda ou pagamento;
  o backend/serviço de pagamento deve validar as operações reais.

## Arquitetura de referência (a validar)

- **Shell Angular:** composição do portfólio, navegação, rotas, contato e
  apresentação de falhas de áreas remotas.
- **Microfrontend da loja:** catálogo demonstrativo, carrinho e simulação de
  finalização, em build independente carregado em runtime.
- **Área de consultas:** página de calendário e solicitação. Sua fronteira
  técnica ainda não foi decidida; não presumir que também será um microfrontend.
- **Serviço de agenda:** não confirmado. O backend deverá validar horários,
  conflitos e confirmação para qualquer uso real.
- **Pagamento:** serviço em outro repositório NDL, conforme informado pelo
  usuário; contrato e fluxo de integração pendentes de validação.

No spike, comparar alternativas para o microfrontend e documentar compatibilidade
com a versão real do Angular CLI, operação, acessibilidade, confiança de origem
e comportamento de falha antes de adicionar dependências.

## Decisões abertas e pendências

1. **Pendente:** valor da consulta e se difere entre atendimento presencial e
   remoto. A regra de 30% não pode ser calculada sem isso.
2. **Pendente:** detalhes/nome de serviços, além da consulta individualizada
   presencial ou remota já descrita no material.
3. **Pendente:** produtos demonstrativos finais, preços e imagens; qualquer
   conteúdo inicial deve estar marcado como fictício.
4. **Pendente:** foto aprovada. Os contatos por WhatsApp e Instagram foram
   confirmados pelo usuário; a aprovação do conteúdo profissional antes da
   publicação continua necessária.
5. **Pendente:** contrato do serviço NDL para pagamento e definição de como a
   confirmação do pagamento se relaciona com o pedido de agenda.
6. **Pendente para uso real:** serviço/backend responsável pela disponibilidade,
   reserva concorrente e resposta de solicitação de horário.
7. **Pendente:** hospedagem/origens permitidas do microfrontend, estratégia de
   publicação e navegadores suportados.

As pendências comerciais e de integração não impedem o shell nem os fluxos
demonstrativos. Não apresentar como confirmada nenhuma integração real.

## Fluxo de aprendizagem e revisão

1. **Maria (analista):** esclarece requisitos e mantém pendências explícitas.
2. **Wilson (arquiteto):** organiza arquitetura, trade-offs e tarefas pequenas.
3. **Guanabara (implementação/mentoria):** orienta o estudante e revisa seu
   trabalho; não entrega a aplicação pronta.
4. **Carla (QA):** verifica critérios, evidências, acessibilidade e falhas.

O estudante implementa. Antes de cada etapa, pode pedir explicação; depois,
compartilha a implementação para revisão. Não criar issues externas como parte
desta trilha.

## Critério de conclusão

A trilha de protótipo só se conclui quando o portfólio, a loja remota, o
carrinho/simulação e o fluxo demonstrativo de solicitação estiverem verificados
com testes, build e evidências de acessibilidade. Não declarar pagamentos,
agenda ou disponibilidade reais sem contratos e validações dos serviços
responsáveis.
