# Site sobre o Rock Nacional

Projeto de HTML/CSS/JavaScript desenvolvido para a disciplina de Linguagem de Script para Web (IFTM - Campus Uberaba Parque Tecnológico, 2026).

* **Tema escolhido:** Rock Nacional (Punk Rock, Hardcore e Crossover Thrash)
* **Site publicado (GitHub Pages):** https://fermagon.github.io/Rock-Nacional/

## Páginas do Projeto
* **Início (`index.html`):** Página principal com destaques de bandas brasileiras da cena underground e dados estruturados (Schema.org).
* **Estilos (`estilos.html`):** Tabela cronológica com décadas, características e bandas representativas do rock.
* **Catálogo (`bandas.html`):** Catálogo interativo alimentado por JSON externo, com busca, filtros, ordenação, estatísticas dinâmicas e sistema de favoritos.
* **Contato (`contato.html`):** Formulário para envio de mensagens e sugestões de bandas.

## Funcionalidades Implementadas (JavaScript & JSON)
* **Base de dados externa (`dados.json`):** 12 bandas catalogadas com dados tipados (números, booleanos, arrays e objetos aninhados).
* **Consumo assíncrono (`catalogo.js`):** Carregamento via `fetch` com `async/await`, verificação de status HTTP (`response.ok`) e tratamento de erros na interface.
* **Renderização segura:** Criação dinâmica de cards utilizando `<template>` e `textContent` (sem uso de `innerHTML` com dados externos).
* **Filtros e ordenação:** Busca por texto (nome, cidade ou tag), filtro por categoria gerado dinamicamente a partir dos dados e ordenação por nome ou ano de formação.
* **Estatísticas em tempo real:** Resumo calculado com `Array.prototype.reduce()` exibindo total de bandas exibidas, ano médio de formação, banda mais antiga e mais recente conforme os filtros aplicados.
* **Persistência local:** Sistema de favoritos salvo com `JSON.stringify` no `localStorage` e restaurado automaticamente ao abrir a página.
* **Acessibilidade:** Contador dinâmico com `aria-live="polite"` e feedback visual quando nenhum resultado corresponde à busca.

## Estrutura de Arquivos
```text
Rock-Nacional/
├── index.html       # Página inicial
├── estilos.html     # Linha do tempo dos estilos
├── bandas.html      # Catálogo interativo
├── contato.html     # Formulário de contato
├── style.css        # Folha de estilos global e responsiva
├── catalogo.js      # Lógica de carregamento, filtros, reduce e localStorage
├── dados.json       # Base de dados das bandas
└── README.md        # Documentação do projeto
```

## Tecnologias Utilizadas
* HTML5 Semântico
* CSS3 (Flexbox, Grid e Media Queries)
* JavaScript (ES6+, Fetch API, DOM Templates, LocalStorage)
* JSON & Schema.org (JSON-LD)

## Validação W3C
<img width="971" height="663" alt="site aprovado" src="https://github.com/user-attachments/assets/01e6eb4d-8c4c-451e-a95e-0efa601d4fa0" />

## Lighthouse (celular) antes
<img width="747" height="158" alt="SEO - ANTES" src="https://github.com/user-attachments/assets/c60b10c0-cefc-4cc4-9c62-15da579e353d" />

## Lighthouse (celular) depois
<img width="781" height="163" alt="SEO - DEPOIS" src="https://github.com/user-attachments/assets/1032d47a-cd80-4696-afdf-dafa82d91c78" />

## Validação JSON-LD
<img width="1920" height="874" alt="aprovado" src="https://github.com/user-attachments/assets/84631614-90c5-44d1-8e77-b992500e7168" />
