# Plano — Portfólio profissional com microfrontend de loja

## Como usar este plano

Esta é uma trilha de aprendizado, não uma especificação de produção. Consulte
`spec.md` para requisitos confirmados e pendências; use `tasks.md` para executar
uma etapa pequena por vez. O estudante escreve o código. Guanabara orienta e
revisa; Carla verifica critérios e evidências.

O MFE-00 está concluído quanto ao escopo do protótipo. Conteúdo final,
contratos de agenda/pagamento e operação de produção permanecem explicitamente
pendentes.

## Ponto de partida atual

Aplicação: `NDL-front/ndl-front/`.

- `Home` compõe o portfólio em rolagem contínua, incluindo Consultas; as
  rotas individuais e a página de contatos permanecem disponíveis.
- `src/app/shared/` contém recursos visuais compartilhados do portfólio.
- `/loja` usa somente um componente local mínimo. `angular.json` contém apenas
  `ndl-front`; não há configuração de microfrontend.
- A implementação pronta de MFE-04/05/06 foi retirada intencionalmente para
  aprendizado; as três tarefas estão pendentes para o estudante.

O conteúdo profissional foi informado pelo usuário, não validado de forma
independente. A foto foi aprovada; o conteúdo profissional e os contatos devem
ser aprovados antes de
publicação. O pagamento NDL e a disponibilidade de agenda não têm contratos
confirmados neste plano.

## Direção arquitetural e responsabilidades

```text
Browser
  -> Shell (portfólio, rotas, sidebar e tratamento de falhas)
       -> páginas do portfólio
       -> área de consultas (calendário demonstrativo e solicitação)
       -> microfrontend da loja (build separado e carga em runtime)
            -> catálogo demonstrativo e carrinho
            -> simulação de finalização
                 -> integração de pagamento NDL futura, contrato pendente
       -> serviço de agenda futuro para validar e reservar horários
```

- **Shell:** mantém o portfólio e a navegação utilizáveis mesmo se a loja remota
  não carregar.
- **Portfólio:** apresenta a foto aprovada e conteúdo profissional sujeito a
  aprovação. A sidebar usa ícones de WhatsApp e Instagram como contatos,
  sem link de navegação para `/contatos`; a rota/página existente não deve ser
  alterada.
- **Microfrontend da loja:** é responsável pelo catálogo e carrinho de
  demonstração; sua independência exige builds e carregamento runtime reais.
- **Área de consultas:** apresenta calendário e horários demonstrativos. No
  protótipo, o botão apenas informa que a funcionalidade está em construção e
  orienta contato pelo WhatsApp; não coleta nem envia uma solicitação. O backend
  será autoridade de disponibilidade e concorrência quando existir.
- **Pagamento:** o serviço NDL externo é uma dependência futura, não uma
  integração confirmada. A consulta custa R$ 350,00 por 90 minutos; a regra
  informada prevê pagamento inicial não reembolsável de 30% (R$ 105,00).

### Trade-offs e escolha técnica

1. **Lazy loading interno** é simples e ensina rotas sob demanda, mas entrega um
   único build. Não satisfaz, sozinho, o requisito de microfrontend.
2. **Federation/runtime loader** pode integrar aplicações Angular diretamente,
   mas exige avaliar compatibilidade de build, dependências compartilhadas,
   resolução de remote, versionamento e falhas.
3. **Web Component** oferece um contrato baseado no navegador, mas transfere
   complexidade para eventos, estilos, lifecycle e acessibilidade.
4. **Iframe** pode separar documentos/origens, mas complica comunicação,
   navegação e experiência integrada.

O spike (MFE-04) compara ao menos duas opções viáveis para Angular 21.2/CLI
atual e verifica builds separados e carga em runtime. Não escolher nem instalar
uma dependência antes de avaliar compatibilidade e trade-offs.

### Situação da fronteira da loja

A implementação pronta anterior foi retirada intencionalmente. Não há prova
remota atual nem decisão técnica imposta: MFE-04/05/06 devem ser realizadas
pelo estudante. A escolha e a revisão da fronteira cabem a Wilson.

O portfólio agora inclui Consultas na rolagem contínua; Loja continua em rota
própria. As rotas individuais foram preservadas. O calendário usa datas do mês
atual e janelas demonstrativas de duas horas (10:00–12:00, 14:00–16:00 e
18:00–20:00), distintas da consulta de 90 minutos. O botão mostra uma mensagem de
funcionalidade em construção com ou sem seleção, sem enviar dados, reservar ou
abrir o WhatsApp; seleção de data/horário permanece disponível.
Por decisão posterior do usuário (opção 3), o fundo de gradientes foi removido.
As seções agora usam fade simples de 600ms ao entrar no viewport, uma vez por
montagem, com Intersection Observer. Sem suporte ou com movimento reduzido,
o conteúdo permanece visível; foco por teclado revela imediatamente.
O shell renderiza um DNA SVG original, verde-claro e desfocado,
com deslocamento de -24px a 24px em ciclos alternados de 8 segundos, opacidade
de 18% e desfoque de 0.4px, conforme ajuste posterior solicitado pelo usuário.
O DNA é decorativo e não captura cliques. O controle de pausa foi removido
por pedido do usuário; redução de movimento continua desativando o movimento.
A ausência de pausa na animação contínua é uma pendência frente a WCAG 2.2.2,
não uma garantia de conformidade. Referências:
[Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API),
[SVG path](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/path),
[animation](https://developer.mozilla.org/en-US/docs/Web/CSS/animation) e
[prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).

## Sequência, dependências e critérios de avanço

```text
MFE-00 Requisitos do protótipo (concluído)
       |
MFE-01 Entender a aplicação e criar o shell
       |
MFE-02 Rotas e sidebar acessível
       +----> MFE-03 Conteúdo do portfólio e placeholders
       |           |
       |           +----> MFE-04 Spike de build independente e carga runtime
       |                       |
       |                       +----> MFE-05 Fallback de falha do remote
       |                       |
       |                       +----> MFE-06 Loja demonstrativa e carrinho
       |
       +----> MFE-07 Calendário e solicitação demonstrativa
                    |
MFE-08 Revisão final, testes e acessibilidade
```

- **MFE-00:** decisões do escopo de protótipo estão registradas. Conteúdo
  final e integrações reais permanecem pendentes e não bloqueiam
  demonstrações locais.
- **MFE-01–03:** desenvolvem fundamentos Angular, shell, navegação e conteúdo
  usando `features/home` e a configuração existente.
- **MFE-04:** exige evidência de builds independentes e carga runtime da loja;
  uma rota lazy no mesmo build não passa.
- **MFE-05:** mantém o shell navegável se o artefato remoto falhar.
- **MFE-06:** usa catálogo fictício e finalização simulada. Não integra ou
  simula sucesso de pagamento real.
- **MFE-07:** usa horários demonstrativos; a ação mostra apenas uma mensagem de
  funcionalidade em construção, sem enviar solicitação, abrir WhatsApp ou
  reservar. Não tenta resolver concorrência no frontend.
- **MFE-08:** verifica os fluxos e diferencia demonstrações de integrações
  pendentes.

## Estratégia de verificação

### Testes automatizados

- Começar pelos testes de componente/rota mais próximos da tarefa. Verificar a
  configuração de testes real antes de presumir APIs de Vitest.
- Testar navegação, sidebar responsiva/acessível, conteúdo de portfólio e
  placeholders.
- Testar carregamento remoto resolvido e falho, estados de catálogo, carrinho
  e simulação de finalização sem pagamento.
- Testar seleção de data/horário, a mensagem do botão com e sem seleção e o
  reinício da seleção; não testar envio, disponibilidade ou concorrência sem
  backend.
- Rodar `npm test -- --watch=false` e `npm run build` no diretório da aplicação
  quando o estudante implementar, reportando resultados reais. Não instalar
  dependências como parte do planejamento.

### Verificações manuais e de integração

- Usar somente teclado para navegar pelas páginas; conferir foco, estado ativo,
  nomes acessíveis e menu recolhível no celular.
- Confirmar que a foto aprovada é apresentada e que os ícones de
  WhatsApp e Instagram representam contatos, não navegação para `/contatos`.
- Na aba Network, confirmar requisição do artefato remoto separado e provar que
  a loja carrega em runtime, não embutida no bundle do shell.
- Simular remote indisponível e verificar fallback com shell ainda utilizável.
- No fluxo da loja, conferir carrinho e total demonstrativo; não declarar
  pagamento realizado.
- No calendário, conferir escolha de horário e texto “Solicitar agendamento”.
  Confirmar a mensagem de funcionalidade em construção com e sem seleção e que
  o clique não envia dados, reserva horário nem abre o WhatsApp.
- Antes de produção, validar com responsáveis os contratos de agenda e
  pagamento, preço, disponibilidade e comportamento em conflito.

## Riscos e mitigação

| Risco | Mitigação/critério |
|---|---|
| Lazy loading confundido com microfrontend | Exigir builds distintos e evidência de carga runtime |
| Remote indisponível derruba a experiência | Fallback isolado; shell permanece navegável |
| Placeholder parece dado real | Identificar os dados de catálogo como demonstração; usar os ícones confirmados de WhatsApp e Instagram como contatos |
| Produtos de saúde sugerem indicação clínica | Usar conteúdo fictício; não inventar dose ou alegação terapêutica |
| Horário demonstrativo parece reservado | Usar “Solicitar agendamento”; não afirmar confirmação sem backend |
| Solicitações simultâneas | Backend deve validar disponibilidade e reserva; frontend apresenta resultado |
| Pagamento inicial confundido com cobrança real | Informar a regra de 30% (R$ 105,00), sem cobrar no protótipo |
| Pagamento NDL presumido como integrado | Tratar como dependência externa; validar contrato antes da integração |
| Dependência escolhida cedo | Comparar opções e verificar Angular CLI/build antes de recomendar pacote |

## Registro de aprendizagem

Ao fim de cada tarefa, o estudante anota em seu PR ou caderno:

- O que aprendeu sobre o conceito da etapa.
- Qual alternativa considerou e por que a escolheu.
- O que falhou e como isolou o problema.
- O que ainda depende da profissional ou dos responsáveis por backend/pagamento.
- Evidência de verificação, sem declarar resultados que não executou.
