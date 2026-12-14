---
name: testes-acessibilidade-angular
description: "Orientar testes Angular e verificar acessibilidade das interfaces do NDL Front."
---

# Testes e acessibilidade Angular

Use esta skill ao planejar ou verificar comportamento e acessibilidade de
componentes. Leia os critérios e os testes próximos, como
`NDL-front/ndl-front/src/app/features/home/home.spec.ts`.

1. Derive cenários positivos, negativos e de borda; cubra interação e estados
   relevantes, não apenas criação do componente.
2. Siga os padrões de `TestBed`, `ComponentFixture` e estabilização usados no
   projeto; o `package.json` declara Vitest. Isole dependências externas.
3. Verifique HTML semântico, nomes acessíveis, rótulos, foco e operação por
   teclado; avalie contraste e mensagens de erro quando aplicáveis.
4. Com dependências disponíveis, execute os testes e o build pertinentes
   conforme `AGENTS.md`; informe comandos, resultados e itens não verificados.
   Testes automatizados não substituem verificação manual de acessibilidade.

Não presuma ferramenta automatizada de acessibilidade instalada nem alegue
conformidade sem evidências. Gerar ou editar testes exige autorização explícita
quando Guanabara estiver atuando como mentor.
