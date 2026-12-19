# NDL Front

Frontend da aplicação **ndl-front**, desenvolvido em Angular 21.2. A interface
apresenta as páginas institucionais e de estudo do projeto NDL e usa Angular
Router, TypeScript 5.9, SCSS, RxJS 7.8 e Vitest para testes.

## Pré-requisitos

- Node.js 20 ou superior
- npm 10 ou superior
- Angular CLI compatível com Angular 21 (opcional; os scripts npm já chamam o CLI local)

## Instalação

Na raiz deste projeto, instale as dependências:

```bash
npm install
```

Depois, inicie o servidor de desenvolvimento:

```bash
npm start
```

A aplicação fica disponível em `http://localhost:4200/`.

## Comandos

| Comando | Resultado |
| --- | --- |
| `npm start` | Executa `ng serve ndl-front` |
| `npm run build` | Gera o build da aplicação `ndl-front` |
| `npm test -- --watch=false` | Executa os testes unitários uma única vez |
| `npm run watch` | Compila em modo watch com a configuração de desenvolvimento |
| `npm run ng -- <comando>` | Encaminha comandos ao Angular CLI local |

Os scripts declarados em `package.json` são:

- `start`: `ng serve ndl-front`
- `build`: `ng build ndl-front`
- `watch`: `ng build ndl-front --watch --configuration development`
- `test`: `ng test ndl-front`
- `ng`: `ng`

## Rotas

A aplicação possui as seguintes rotas:

- `/`: página inicial (`Home`)
- `/metodo`: método
- `/loja`: loja
- `/contatos`: contatos
- `/consultas`: consultas e agendamento demonstrativo
- `/servicos`: serviços
- `/sobre`: sobre
- `/formacao`: formação
- qualquer outra URL: página não encontrada

## Estado atual

### Loja e contatos

A página `/loja` está em construção e exibe apenas o título “Loja” e uma
mensagem informando que a página ainda está em construção. Não há catálogo,
carrinho, checkout ou integração com backend nessa implementação.

A página `/contatos` também está em construção e contém apenas o título
“Contatos” e uma mensagem correspondente.

### Agendamento demonstrativo

A página `/consultas` usa um calendário local e oferece janelas demonstrativas
de duas horas:

- 10:00–12:00
- 14:00–16:00
- 18:00–20:00

A consulta é apresentada com duração de 90 minutos. O botão
“Solicitar agendamento” valida se data e horário foram selecionados e informa
que a funcionalidade está em construção. Neste estado, o site não realiza
cobrança, não envia uma solicitação ao backend e não cria uma reserva.

A interface informa que 30% do valor de R$ 350,00, equivalentes a R$ 105,00,
seriam cobrados no ato do agendamento e não seriam reembolsáveis. Essas regras
são demonstrativas; a disponibilidade, o pagamento e a concorrência ainda
dependem de uma implementação de backend.

## Estrutura

Estrutura principal das fontes:

```text
src/
├── app/
│   ├── app.routes.ts
│   ├── app.config.ts
│   ├── app.ts
│   ├── features/
│   │   ├── about/
│   │   ├── appointments/
│   │   ├── contacts/
│   │   ├── home/
│   │   ├── method/
│   │   ├── not-found/
│   │   ├── services/
│   │   ├── shop/
│   │   └── training/
│   └── shared/
│       ├── dna-background.html
│       ├── dna-background.scss
│       ├── dna-background.ts
│       ├── scroll-reveal.ts
│       └── scroll-reveal.spec.ts
└── main.ts
```

Os diretórios `features` e `shared` são os módulos de aplicação atualmente
presentes em `src/app`. O projeto não possui hoje os diretórios `core` ou
`assets` em `src/app`/`src`.

## Especificações

O planejamento funcional do projeto está em:

- [Especificação](../../specs/microfrontends-ecommerce/spec.md)
- [Plano](../../specs/microfrontends-ecommerce/plan.md)
- [Tarefas](../../specs/microfrontends-ecommerce/tasks.md)
