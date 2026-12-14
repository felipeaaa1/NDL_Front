# Plano — E-commerce multi-loja com microfrontend de catálogo

## Como usar este plano

Esta é uma trilha de aprendizado, não uma especificação de implementação
fechada. Consulte `spec.md` para o objetivo, os limites e as perguntas a Maria;
use `tasks.md` para executar uma etapa pequena por vez. O estudante escreve o
código. Guanabara orienta/revisa e Carla verifica critérios e evidências.

Não comece a integração de tenant nem escolha biblioteca/versão de
microfrontend até os requisitos e a compatibilidade estarem confirmados.

## Ponto de partida confirmado

Aplicação: `NDL-front/ndl-front/`.

- `src/app/features/home/`: componente standalone simples e seu template/teste.
- `src/app/app.routes.ts`: rota raiz renderiza diretamente `Home`.
- `src/app/app.config.ts`: registra `provideRouter`.
- `src/app/app.ts` e `app.html`: composição atual da aplicação.
- `package.json` e `angular.json`: Angular 21.2/CLI e build application atual;
  não se identificou configuração de microfrontend.
- `core` e `shared` só aparecem como proposta no README; não assumir que
  existem nem criar ambos por convenção sem necessidade justificada.

O backend vizinho declara `GET /product/sku`; o contrato observado inclui
`data`, `nextCursor`, `name`, `price`, `available` e `thumbnailUrl`. O
endpoint/ambiente ativo, CORS, autorização e escopo de loja continuam sem
verificação. Trate `localhost:8080` somente como hipótese até confirmação.

## Direção arquitetural e responsabilidades

```text
Browser
  -> Shell (rotas, loja ativa, navegação, fallback)
       -> Home configurável da loja
       -> contrato runtime do catálogo (microfrontend separado)
            -> cliente HTTP do catálogo
                 -> API NDL (contrato/escopo pendentes de validação)
```

- **Shell:** decide como as páginas se encaixam e mantém navegação utilizável
  mesmo se o remote não carregar. Não deve duplicar o catálogo.
- **Home/configuração:** exibe dados de apresentação por loja. Exemplos
  estáticos podem ensinar composição/configuração; sua origem final é questão
  de produto.
- **Catálogo:** contém a experiência de listagem e mantém um contrato estável
  com o shell. Independência exige build e carregamento em runtime reais.
- **Cliente HTTP:** encapsula URL, parâmetros, mapeamento e erros. Componentes
  não devem espalhar `localhost:8080` nem detalhes de cursor.
- **Backend:** define e aplica autorização e filtragem por loja. Frontend,
  remote separado e parâmetros de URL não fornecem isolamento de dados.

### Trade-offs e escolha técnica

1. **Lazy loading interno** é a opção de menor custo e ensina rotas sob demanda,
   mas entrega um único build. Serve como etapa pedagógica, não como aceite do
   microfrontend.
2. **Federation/runtime loader** pode oferecer integração mais direta entre
   aplicações Angular, mas adiciona dependência, compatibilidade de build,
   contratos de compartilhamento de dependências e operação de manifest/URL.
3. **Web Component** reduz o vínculo do contrato de integração com o roteador
   Angular, mas transfere complexidade para eventos, estilos, lifecycle e
   integração acessível.
4. **Iframe** pode separar documento e origem, mas torna comunicação, navegação
   e experiência integrada mais trabalhosas; não é uma escolha implícita.

O spike (MFE-04) deve comparar pelo menos duas opções viáveis para o ambiente
real, verificar compatibilidade com Angular CLI/configuração atuais e propor
um registro curto de decisão. Dependência e versão só podem ser decididas
depois dessa verificação; não instalar nada durante o planejamento.

## Sequência, dependências e critérios de avanço

```text
MFE-00 Requisitos/contrato
       |
MFE-01 Shell e rotas
       |
MFE-02 Navegação acessível
       |
MFE-03 Home por configuração de loja
       |
MFE-04 Spike de build independente + carga runtime
       |
       +----> MFE-05 Fallback de falha do remote
       |
       +----> MFE-06 Catálogo HTTP e estados
                    |
                 MFE-07 Testes, acessibilidade e segurança/isolamento
```

- MFE-00 bloqueia qualquer decisão final sobre URL de loja, fonte de
  configuração e escopo de dados. Se Maria ainda não tiver resposta, registrar
  hipóteses e limitar o trabalho às partes independentes.
- MFE-01 a MFE-03 desenvolvem fundamentos Angular e shell em cima de
  `features/home` e da configuração existente. Mudança estrutural só quando
  houver responsabilidade concreta.
- MFE-04 depende do fluxo de shell compreendido, mas não da API. A aceitação
  exige builds distintos e carregamento runtime comprovados, não apenas uma
  rota lazy.
- MFE-05 protege o shell quando o artefato remoto não está disponível.
- MFE-06 pode avançar após o contrato de API ser confirmado; serviço ausente
  deve ser cenário esperado de desenvolvimento, não razão para apagar o estado
  de erro.
- MFE-07 encerra com evidências de teste e pendências documentadas. Falta de
  garantia backend de isolamento impede declarar o produto seguro para
  multi-loja real, ainda que o frontend passe.

## Estratégia de verificação

### Testes automatizados

- Começar pelos testes de componente/rota mais próximos do comportamento da
  tarefa. Verificar a configuração de testes real antes de presumir APIs de
  Vitest.
- Testar mudança de rota, configuração de loja, renderização sem miniatura,
  estados de carregamento/vazio/erro, paginação por cursor e tentativa de
  recuperação.
- Testar o shell com remote resolvido e com falha/timeout. Isolar o carregador
  runtime por contrato para não precisar de uma origem externa em cada teste.
- Rodar `npm test -- --watch=false` e `npm run build` no diretório da aplicação
  quando o estudante implementar, e reportar resultados reais. Não executar
  comandos nem instalar dependências como parte deste plano documental.

### Verificações manuais e de integração

- Confirmar as duas lojas de demonstração e que voltar/trocar loja não deixa
  estado visual incoerente.
- Na aba Network do navegador, confirmar requisição do artefato remoto separado
  e provar que o shell carrega o catálogo em runtime. Fazer um build/package
  separado do catálogo e do shell; inspecionar de onde veio cada artefato.
- Simular URL/remote indisponível e observar mensagem de fallback e navegação
  preservada.
- Com backend confirmado, verificar request/response, `size`, cursor,
  miniatura nula e tratamento de HTTP/CORS. Com backend parado, observar estado
  de erro recuperável; não fingir que a chamada passou.
- Verificar tabulação completa, foco visível, nomes acessíveis, landmarks,
  contraste conforme a ferramenta disponível, mensagens de erro e viewport
  estreito.
- Pedir ao responsável pelo backend evidência de testes de autorização e
  isolamento entre tenants/lojas; confirmar que requisições cruzadas não
  retornam dados de outra loja. Não usar apenas inspeção visual do frontend
  como evidência.

## Riscos e mitigação

| Risco | Mitigação/critério |
|---|---|
| Lazy loading confundido com microfrontend | Exigir builds independentes e evidência da carga remota em runtime |
| API não ativa em `localhost:8080` | Confirmar ambiente; manter erro/vazio distintos e documentar proxy/CORS |
| Contrato sem tenant/loja | Bloquear uso real multi-loja até contrato, autorização e testes do backend |
| Remote fora do ar ou incompatível | Fallback no shell, telemetria/diagnóstico a definir e compatibilidade coberta no spike |
| Configuração de loja ainda sem origem | Usar dados didáticos isolados e marcados como provisórios |
| Dependência escolhida cedo | Comparar opções e verificar Angular CLI/build antes de recomendar pacote/versão |
| Dados de produto com miniatura nula | Imagem opcional e layout com fallback acessível, sem URL inventada |
| CORS/proxy tratado como lógica de componente | Centralizar endpoint por configuração e coordenar configuração de ambiente |

## Registro de aprendizagem

Ao fim de cada tarefa, o estudante anota em seu PR ou caderno:

- O que aprendeu sobre o conceito da etapa.
- Qual alternativa considerou e por que a escolheu.
- O que falhou e como isolou o problema.
- O que ainda depende de Maria/backend.
- Evidência de verificação, sem declarar resultados que não executou.
