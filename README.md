# Site sobre o Rock Nacional

Projeto de HTML, CSS e JavaScript desenvolvido para a disciplina de Linguagem de Script para Web (IFTM - Campus Uberaba Parque Tecnológico, 2026).

* **Tema escolhido:** Rock Nacional (Punk Rock, Hardcore e Crossover Thrash)
* **Site publicado (GitHub Pages):** https://fermagon.github.io/Rock-Nacional/

---

## Páginas do Projeto
* **Início (`index.html`):** Página principal com destaques de bandas brasileiras da cena underground, alternância de tema e dados estruturados (Schema.org).
* **Estilos (`estilos.html`):** Tabela cronológica com décadas, características e bandas representativas do rock.
* **Catálogo (`catalogo.html`):** Catálogo interativo alimentado por JSON externo, com busca, botões de filtro por estilo, ordenação, estatísticas dinâmicas, favoritos e modal de detalhes.
* **Contato (`contato.html`):** Formulário interativo com validação nativa e customizada em tempo real.

---

## Funcionalidades Implementadas (HTML, CSS, JavaScript & JSON)

### Interface Global, Navegação e Tema (`global.js` & `style.css`)
* **Navegação acessível:** Menu consistente em todas as páginas indicando a rota atual com `aria-current="page"`.
* **Menu responsivo:** Botão hambúrguer nativo para telas menores controlado via `aria-expanded` e atributo `hidden` (sem dependências externas).
* **Tema Claro / Escuro:** Alternância dinâmica usando variáveis CSS (`:root` e `[data-tema="claro"]`) com preferência salva e restaurada via `localStorage`.

### Catálogo Interativo e Modal (`catalogo.js` & `dados.json`)
* **Base de dados externa (`dados.json`):** 12 bandas catalogadas com dados tipados (números, booleanos, arrays, caminhos de imagem, descrições e objetos aninhados).
* **Consumo assíncrono:** Carregamento via `fetch` com `async/await`, verificação de status HTTP (`response.ok`) e tratamento visual de falhas.
* **Renderização segura e `data-*`:** Criação dinâmica de cards utilizando `<template>`, `textContent` e atributos `data-id`, `data-categoria` e `data-ano`.
* **Filtros por botões (`dataset`) e ordenação:** Botões de categoria gerados dinamicamente que filtram usando `dataset` e classe `.ativa` (`aria-pressed`), combinados com busca textual e ordenação por nome ou ano.
* **Modal de detalhes (`<dialog>`):** Janela modal nativa `<dialog>` exibindo foto, metadados e história da banda selecionada, atualizando `src` e `alt` dinamicamente com `setAttribute`.
* **Estatísticas em tempo real:** Resumo calculado com `Array.prototype.reduce()` exibindo total de bandas, ano médio de formação, banda mais antiga e mais recente.
* **Funcionalidade Extra — Sistema de Favoritos Persistente:** Permite favoritar/desfavoritar bandas com estado salvo em `localStorage` (`JSON.stringify`) e filtro exclusivo para exibir apenas as favoritas.

### Formulário Validado (`contato.js`)
* **Validação completa:** Uso de atributos HTML5 (`required`, `minlength`, `min`, `max`, `pattern`) aliados à validação via JavaScript (`ValidityState`), marcação de acessibilidade com `aria-invalid="true"` e mensagens de erro/sucesso exibidas diretamente na tela com `aria-live="polite"`.

---

## Estrutura de Arquivos
```text
Rock-Nacional/
├── index.html       # Página inicial
├── estilos.html     # Linha do tempo dos estilos
├── catalogo.html      # Catálogo interativo e modal <dialog>
├── contato.html     # Formulário de contato com validação
├── style.css        # Folha de estilos global, variáveis de tema e responsividade
├── global.js        # Controle do menu responsivo e tema claro/escuro
├── catalogo.js      # Lógica de fetch, filtros via dataset, reduce, dialog e favoritos
├── contato.js       # Validação acessível do formulário de contato
├── dados.json       # Base de dados das bandas
└── README.md        # Documentação do projeto
```

---

## Tecnologias Utilizadas
* HTML5 Semântico (`<dialog>`, `<template>`, atributos ARIA)
* CSS3 (Variáveis CSS, Flexbox, Grid e Media Queries)
* JavaScript ES6+ (Fetch API, `async/await`, DOM Manipulation, `dataset`, `ValidityState`, `localStorage`)
* JSON & Schema.org (JSON-LD)

---

## Validações e Auditorias

### Validação W3C (HTML5)
<img width="971" height="663" alt="Validação W3C sem erros ou avisos" src="https://github.com/user-attachments/assets/01e6eb4d-8c4c-451e-a95e-0efa601d4fa0" />

### Lighthouse (Mobile) — Antes
<img width="747" height="158" alt="Lighthouse antes das otimizações" src="https://github.com/user-attachments/assets/c60b10c0-cefc-4cc4-9c62-15da579e353d" />

### Lighthouse (Mobile) — Depois
<img width="781" height="163" alt="Lighthouse depois das otimizações" src="https://github.com/user-attachments/assets/1032d47a-cd80-4696-afdf-dafa82d91c78" />

### Validação de Dados Estruturados (Schema.org / JSON-LD)
<img width="1920" height="874" alt="aprovado" src="https://github.com/user-attachments/assets/84631614-90c5-44d1-8e77-b992500e7168" />
