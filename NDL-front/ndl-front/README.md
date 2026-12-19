# NDL Front

Frontend da aplicação **NDL**, desenvolvido em **Angular**.
O objetivo deste projeto é fornecer a interface web que consome as APIs do backend NDL.

Este projeto foi gerado utilizando **Angular CLI 21.2.2**.

---

# Tecnologias utilizadas

* Angular 21
* TypeScript
* SCSS
* Angular CLI
* Node.js
* RxJS

---

# Requisitos

Antes de rodar o projeto, certifique-se de ter instalado:

* Node.js >= 20
* npm >= 10
* Angular CLI

Verificar versões:

```bash
node -v
npm -v
ng version
```

---

# Rodando a aplicação

Para iniciar o servidor de desenvolvimento:

```bash
ng serve ndl-front
```

Depois abra no navegador:

```
http://localhost:4200
```

O Angular fará **hot reload automaticamente** sempre que o código for alterado.

## Estado da loja

O workspace tem apenas a aplicação `ndl-front`. A rota `/loja` apresenta um
componente local mínimo, em construção. A implementação pronta do projeto
remoto, catálogo, carrinho e integração foi retirada intencionalmente para que
o estudante construa a solução. MFE-04, MFE-05 e MFE-06 estão pendentes.

```bash
npm test -- --watch=false
npm run build
```

O calendário apresenta janelas demonstrativas de duas horas: 10:00–12:00,
14:00–16:00 e 18:00–20:00. A consulta custa R$ 350,00 e dura 90 minutos.
A regra informada prevê pagamento inicial não reembolsável de 30% (R$ 105,00).
O site ainda não cobra, envia solicitação ou reserva horário; o botão não abre
o WhatsApp. Um backend futuro deve validar disponibilidade e concorrência.
O conteúdo profissional ainda depende de aprovação antes da publicação, e os
contratos de backend, agenda concorrente e pagamento NDL continuam pendentes.

As seções usam fade simples ao entrar na tela, uma vez por montagem, via
Intersection Observer. Sem suporte ou com movimento reduzido, o conteúdo
permanece visível; foco por teclado também revela a seção imediatamente.
O fundo anterior foi substituído por um DNA SVG original, verde-claro e
levemente desfocado, com deslocamento de -24px a 24px em ciclos alternados de
8 segundos e opacidade de 18%. Está presente no shell.
O botão de pausa foi removido por solicitação do usuário, e
`prefers-reduced-motion` desativa seu movimento. Consulte a decisão e a revisão em
[plan.md](../../specs/microfrontends-ecommerce/plan.md) e
[tasks.md](../../specs/microfrontends-ecommerce/tasks.md).

Sem controle de pausa para a animação contínua, não afirmar conformidade com
WCAG 2.2.2; essa decisão deve ser revista antes de publicação acessível.

---

# Estrutura do projeto

```
src
 ├ app
 │ ├ core
 │ │ ├ services
 │ │ ├ interceptors
 │ │ └ guards
 │ │
 │ ├ shared
 │ │ ├ components
 │ │ └ models
 │ │
 │ └ features
 │
 ├ assets
 ├ environments
 └ main.ts
```
---

# Roadmap

* [ ] integração com backend
* [ ] sistema de autenticação
* [ ] gerenciamento de usuários
* [ ] dashboard principal
* [ ] deploy com Docker

