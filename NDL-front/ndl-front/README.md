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
ng serve
```

Depois abra no navegador:

```
http://localhost:4200
```

O Angular fará **hot reload automaticamente** sempre que o código for alterado.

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

