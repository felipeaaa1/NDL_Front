# Tarefas — E-commerce multi-loja com microfrontend de catálogo

Tarefas didáticas, pequenas e ordenadas. Faça uma por vez: estudante
implementa, Guanabara explica/revisa e Carla verifica. As tarefas não são
issues externas.

## MFE-00 — Fechar perguntas de produto e validar o contrato disponível

**Objetivo:** separar requisitos confirmados de hipóteses antes de decidir
integração, tenant ou endereço de loja.

**Aprender:** requisito funcional vs. hipótese técnica; contrato HTTP; por que
identidade de loja e autorização não podem ser inferidas da interface.

**Passos orientados:**

1. Levar a Maria as perguntas em `spec.md` sobre URL/seleção de loja,
   personalização, fonte das configurações, catálogo compartilhado, tenant,
   autorização, endpoint, ambientes e hospedagem do remote.
2. Confirmar com a equipe backend se o contrato real é `GET /product/sku`,
   sua origem por ambiente, formato atual, filtros aceitos, CORS e requisitos de
   autenticação/autorização. A inspeção atual aponta `{ data, nextCursor }`,
   `size` padrão 15/limites 1–50 e DTO com `name`, `price`, `available` e
   `thumbnailUrl`; confirmação estática não substitui contrato publicado.
3. Marcar cada resposta como confirmada, provisória ou pendente. Se pendente,
   limitar o escopo aos fundamentos de shell e exemplos locais.

**Arquivos prováveis:** `specs/microfrontends-ecommerce/spec.md` (registro de
decisões, se solicitado); documentação do contrato somente se já houver local
apropriado aprovado.

**Verificação e aceite:** questões bloqueantes têm resposta ou dono/prazo
registrados; URL `localhost:8080`, dados ativos e multitenancy não são
apresentados como fatos sem evidência.

**Dependências:** nenhuma.  
**Avance quando:** estiver claro quais tarefas podem usar dados de demonstração
e quais dependem de Maria/backend.

**Perguntas/dicas:** Qual evidência diferencia uma API implementada de uma API
acessível neste ambiente? Onde a autorização deve ser aplicada para valer
independentemente do cliente?

## MFE-01 — Entender a aplicação e introduzir o shell pela rota existente

**Objetivo:** compreender bootstrap/roteador e fazer a rota raiz apresentar um
shell que abriga a Home sem interromper o app atual.

**Aprender:** standalone components, `Routes`, `RouterOutlet`, composição de
componentes e responsabilidade de layout.

**Passos orientados:**

1. Ler `src/main.ts`, `src/app/app.ts`, `app.html`, `app.config.ts`,
   `app.routes.ts` e a feature Home. Desenhar o fluxo de inicialização em suas
   palavras.
2. Planejar qual componente possui layout persistente e qual área troca com a
   rota. Partir da estrutura existente; não criar `core`/`shared` só para
   corresponder ao README.
3. Fazer a raiz renderizar o shell e colocar a Home dentro da área de rota.
   Manter nomes técnicos/código em inglês.
4. Criar/ajustar o teste mais próximo para comprovar shell e Home.

**Arquivos prováveis:** `NDL-front/ndl-front/src/app/app.routes.ts`,
`app.ts`/`app.html`/`app.scss`, novos arquivos de shell apenas se a
responsabilidade exigir, e testes correspondentes.

**Verificação:** teste focado; depois `npm test -- --watch=false` e
`npm run build`, no diretório `NDL-front/ndl-front`.

**Aceite:** a rota inicial continua mostrando a Home, envolvida pelo layout
shell, e não há regressão na inicialização.

**Dependências:** MFE-00 para confirmar limites; pode usar loja demonstrativa
provisória.  
**Avance quando:** estudante explica por que o shell fica no ponto de
composição e por que a Home não deve possuir o roteador global.

**Perguntas/dicas:** O que permanece ao navegar e o que deve ser substituído?
Quem deve conhecer `RouterOutlet`?

## MFE-02 — Rotas e sidebar com navegação acessível

**Objetivo:** oferecer links claros para início e catálogo, incluindo estado
ativo e comportamento compreensível por teclado.

**Aprender:** `RouterLink`, rota ativa, semântica de navegação, foco e
navegação por teclado.

**Passos orientados:**

1. Confirmar com Maria os rótulos e destinos; se não houver confirmação, usar
   “Início” e “Catálogo” como rótulos de demonstração.
2. Definir o elemento semântico de navegação e o comportamento responsivo da
   sidebar sem fixar um design não aprovado.
3. Adicionar rota de catálogo com placeholder explícito até existir
   microfrontend; não simular uma carga remota.
4. Testar navegação por links, indicador de rota atual, foco visível e rota
   desconhecida.

**Arquivos prováveis:** `app.routes.ts`, shell template/SCSS/testes e um
placeholder de feature se necessário.

**Verificação:** teste de rotas/componentes; inspeção manual com Tab/Shift+Tab
e Enter; build.

**Aceite:** links funcionam sem mouse, o foco é visível, a rota ativa é
identificável sem depender só de cor e o shell permanece em navegação.

**Dependências:** MFE-01.  
**Avance quando:** uma pessoa consegue chegar ao início e catálogo usando
somente teclado e entende onde está.

**Perguntas/dicas:** Um item ativo é comunicado a tecnologia assistiva? A
sidebar continua operável em viewport estreito?

## MFE-03 — Personalizar Home com exemplos de lojas

**Objetivo:** demonstrar apresentação personalizada sem duplicar o componente
de página.

**Aprender:** dados de apresentação, tipagem de configuração, estado derivado
da rota/seleção e separação entre conteúdo e template.

**Passos orientados:**

1. Usar somente o mecanismo de identificação confirmado por Maria. Enquanto
   estiver em aberto, utilizar duas lojas de exemplo selecionadas por um
   mecanismo didático identificado como provisório.
2. Definir o contrato mínimo dos dados da Home (por exemplo, nome e texto
   introdutório) com Maria; não inventar branding obrigatório.
3. Renderizar os exemplos a partir dos dados e decidir o fallback para loja
   desconhecida.
4. Testar que as duas apresentações diferem e que a rota/fallback não produz
   conteúdo indefinido.

**Arquivos prováveis:** feature `home`, modelo/configuração de demonstração e
testes; somente criar diretórios novos quando houver responsabilidade real.

**Verificação:** testes de seleção e de renderização; inspeção visual das duas
lojas; build.

**Aceite:** mesma estrutura de página apresenta dados distintos conforme a
loja selecionada, e uma loja desconhecida recebe tratamento explícito. A
origem de demonstração não é confundida com fonte de produção.

**Dependências:** MFE-00 e MFE-01; navegação de MFE-02 recomendada.  
**Avance quando:** configuração e apresentação têm responsabilidades
explicáveis, e não há alegação de isolamento de catálogo.

**Perguntas/dicas:** Que campo é conteúdo e qual é regra de navegação? Onde a
fonte real de configurações deveria entrar sem acoplar o template ao backend?

## MFE-04 — Spike: provar build independente e carga em runtime

**Objetivo:** selecionar, com evidência, uma fronteira viável de microfrontend
para shell e catálogo.

**Aprender:** build/deploy independente, contrato de integração,
compartilhamento/versionamento e diferença entre lazy route e remote runtime.

**Passos orientados:**

1. Escrever um critério comparativo para ao menos duas alternativas aplicáveis
   (por exemplo, federation e Web Component), incluindo compatibilidade com
   Angular 21.2/Angular CLI atual, build, operação, acessibilidade e falha.
2. Verificar documentação e configuração concreta antes de propor biblioteca
   ou versão. Não instalar pacote durante a avaliação.
3. Fazer um protótipo mínimo somente após autorização de implementação: dois
   builds/artefatos separados, um contrato pequeno e resolução do catálogo em
   runtime.
4. Executar shell e remote em artefatos/origens de desenvolvimento apropriados;
   confirmar no Network/log de bootstrap que o remote é carregado e não está
   embutido no bundle do shell.
5. Registrar decisão, limitações, como publicar/atualizar URL e riscos de
   incompatibilidade.

**Arquivos prováveis:** decisão técnica da feature e, após escolha aprovada,
configuração/build e aplicação independente do catálogo. Evitar especificar
nomes de arquivos de plugin antes do spike.

**Verificação:** builds separados reproduzíveis; inspeção de artefatos;
evidência de request/resolução runtime; abrir rota sem carregar localmente o
catálogo no bundle do shell.

**Aceite:** dois builds independentes e carga em runtime demonstrados. Uma
rota lazy do mesmo build não passa este critério. A compatibilidade e a
dependência estão justificadas, não presumidas.

**Dependências:** MFE-01 a MFE-03 e requisitos mínimos de MFE-00.  
**Avance quando:** Wilson aprova a fronteira e seus trade-offs; se nenhuma
opção for compatível, retornar à decisão em vez de contornar silenciosamente.

**Perguntas/dicas:** Se o catálogo muda e o shell não é rebuildado, o que o
usuário recebe? Que request no navegador prova que o artefato veio separado?

## MFE-05 — Tratar indisponibilidade do microfrontend

**Objetivo:** manter o shell utilizável se o remote falhar, demorar ou não
corresponder ao contrato esperado.

**Aprender:** boundary de falha, timeout, fallback e diferença entre falha de
composição e erro do catálogo/API.

**Passos orientados:**

1. Listar falhas observáveis: URL inválida, rede indisponível, timeout,
   bootstrap rejeitado e versão/contrato incompatível.
2. Definir com Maria mensagem, ação de retry e requisitos de diagnóstico.
3. Encapsular a integração no ponto acordado e mostrar fallback dentro da área
   de catálogo; não substituir o shell inteiro por uma tela vazia.
4. Simular falhas sem depender da origem remota real e validar recuperação.

**Arquivos prováveis:** shell/carregador runtime, estado de fallback e testes.

**Verificação:** testes unitários/de integração para sucesso, rejeição,
timeout e retry; teste manual com URL remota indisponível; shell ainda navega.

**Aceite:** falha do catálogo remoto é anunciada e recuperável, sem quebrar a
navegação global; falha não é rotulada como “sem produtos”.

**Dependências:** MFE-04.  
**Avance quando:** Carla puder observar cada estado e confirmar que o fallback
não oculta erro técnico como sucesso vazio.

**Perguntas/dicas:** Qual parte da tela pode falhar sem derrubar o restante?
Como impedir retries infinitos ou mensagens duplicadas?

## MFE-06 — Consumir catálogo HTTP e modelar estados

**Objetivo:** conectar o catálogo ao contrato confirmado e representar
carregamento, vazio, falha e paginação.

**Aprender:** `HttpClient`/provider Angular aplicável, serviço de dados, DTO,
observables/estado assíncrono, cursor e proxy/CORS.

**Passos orientados:**

1. Confirmar rota, origem, formato, filtros, auth, CORS e escopo de tenant com
   backend; configurar a URL fora do componente conforme os ambientes reais.
2. Modelar somente os campos necessários e tolerar `thumbnailUrl: null`.
   Exibir preço e disponibilidade conforme formato confirmado com Maria.
3. Separar requisição HTTP e estados de UI; não converter erro em array vazio.
4. Para continuidade, enviar `nextCursor` como `cursor`; respeitar o limite
   aceito pelo serviço. Não presumir total de resultados.
5. Verificar proxy/CORS com configuração real. Não contornar CORS com
   desabilitação de segurança do navegador.

**Arquivos prováveis:** feature independente de catálogo, serviço/cliente HTTP,
tipos de resposta, configuração de ambiente/proxy apenas se existente e
testes. Não criar `core`/`shared` por antecipação.

**Verificação:** testes com sucesso, `data: []`, `thumbnailUrl: null`,
erro/timeout, cursor e tentativa seguinte; execução contra backend somente
quando confirmado disponível; build e testes.

**Aceite:** carregamento, vazio e erro têm representação distinta; produtos
mostram dados contratuais disponíveis; miniatura ausente não quebra a página;
paginação usa cursor sem duplicar/reiniciar itens. Sem API ativa, a tarefa
documenta a evidência ausente e valida a falha simulada.

**Dependências:** MFE-00 para contrato e endereço; MFE-04 para catálogo real.
Pode ser desenvolvido em paralelo com MFE-05 somente se a fronteira estiver
estável.  
**Avance quando:** Carla confirma estados e chamadas e a equipe backend
confirmou o comportamento que o frontend assume.

**Perguntas/dicas:** `nextCursor: null` significa que não há próxima página no
contrato confirmado? O que usuário deve ver se a primeira chamada falha vs. se
uma chamada de continuação falha?

## MFE-07 — Revisar qualidade, acessibilidade e isolamento antes de uso real

**Objetivo:** verificar o fluxo completo e separar qualidade de interface de
garantias de segurança do servidor.

**Aprender:** testes de integração, acessibilidade, CORS e limites de confiança
entre shell, remote, navegador e backend.

**Passos orientados:**

1. Revisar critérios de rotas, duas lojas, carregamento remoto, fallback,
   estados HTTP, cursor e imagens opcionais.
2. Fazer inspeção por teclado e ferramenta de acessibilidade disponível;
   registrar defeitos com passo de reprodução, impacto e evidência.
3. Confirmar com backend testes de autorização/isolamento: trocar identificador
   de loja não deve permitir ler dados de outra loja sem permissão. Não testar
   contra dados reais sem autorização.
4. Rever origens permitidas para remote e API, comportamento de CORS e
   configuração de ambientes; registrar o que falta para deploy.
5. Executar `npm test -- --watch=false` e `npm run build` e registrar
   literalmente os resultados, sem afirmar sucesso se não executados.

**Arquivos prováveis:** testes dos componentes/serviços/rotas e documentação
de evidências ou pendências no PR da implementação; nenhuma alteração de
backend nesta tarefa sem autorização e planejamento próprios.

**Verificação:** teclado, leitor de tela/ferramenta disponível, testes
automatizados e build; evidência do backend revisada pelo responsável. Relatar
serviço/remote não verificado como pendência.

**Aceite:** shell e catálogo funcionam nos cenários confirmados; erros são
visíveis; critérios de acessibilidade têm evidência; nenhuma afirmação de
isolamento é feita sem validação do backend. Sem validação backend, declarar
“não pronto para uso real multi-loja”.

**Dependências:** MFE-02, MFE-04, MFE-05, MFE-06 e decisões de MFE-00.  
**Critério de avanço/conclusão:** Carla registra evidências, pendências e
resultado de cada comando; Maria confirma que a entrega corresponde aos
requisitos revisados.
