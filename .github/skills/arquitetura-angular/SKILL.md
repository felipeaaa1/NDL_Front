---
name: arquitetura-angular
description: "Analisar e planejar responsabilidades, rotas e organização Angular do NDL Front."
---

# Arquitetura Angular do NDL Front

Use esta skill ao avaliar onde uma mudança de interface pertence ou ao planejar
uma feature. Leia `AGENTS.md`, requisitos e código relacionado antes de propor.

1. Inspecione `NDL-front/ndl-front/src/app/app.routes.ts`, `app.config.ts` e
   a feature relevante. Hoje a rota inicial aponta para `features/home`.
2. Mantenha responsabilidades específicas junto da feature. O README propõe
   `core` para serviços, interceptadores e guards e `shared` para componentes
   e modelos compartilhados; confirme a necessidade antes de criar diretórios.
3. Avalie fluxo de dados, estado, dependências, navegação e acessibilidade;
   separe fatos observados de propostas e explique os trade-offs.
4. Não presuma backend integrado, autenticação ou biblioteca adicional.
   Encaminhe decisões arquiteturais a Wilson e dúvidas de negócio a Maria.

Planejar ou orientar não autoriza edição. Em modo de mentoria, dê passos e
perguntas em vez de fornecer uma solução completa.
