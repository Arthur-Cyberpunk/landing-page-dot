# Landing Page — Dot Digital Group

Landing page educacional construída com HTML, CSS e JavaScript puro, seguindo princípios de **Clean Code** com arquitetura modular.

## 🎯 Funcionalidades

- Hero com card de dashboard
- Player de vídeo YouTube responsivo (16:9)
- Layout em duas colunas com imagem e texto
- Carrossel de imagens com auto-play, setas e dots
- Quote box com cards abrir/fechar (laterais + central)
- Player de áudio com play/pause, progresso, volume e mute
- Atividade discursiva (textarea → responder → feedback → alterar)
- Atividade objetiva (radio buttons → responder → feedback → alterar)
- Persistência de estado via **sessionStorage** (respostas, seleções, feedback)
- FAQ com accordion animado
- Footer com ano dinâmico
- 100% responsivo (4 breakpoints)

## 📁 Estrutura

```
new-lading-page/
├── index.html
├── assets/
│   ├── audios/
│   ├── icons/
│   └── images/
└── src/
    ├── sections/
    │   ├── hero.html
    │   ├── content.html
    │   ├── carousel.html
    │   ├── quote-box.html
    │   ├── activities.html
    │   ├── faq.html
    │   └── footer.html
    ├── scripts/
    │   ├── main.js                  ← orquestrador (imports)
    │   └── modules/
    │       ├── accordion.js
    │       ├── audio-player.js
    │       ├── carousel.js
    │       ├── discursive-activity.js
    │       ├── footer.js
    │       ├── html-loader.js       ← carrega seções HTML
    │       ├── objective-activity.js
    │       ├── quiz.js
    │       ├── quote-cards.js
    │       └── storage.js           ← helpers sessionStorage
    └── styles/
        ├── main.css                 ← orquestrador (imports)
        ├── reset.css
        ├── responsive.css           ← orquestrador (imports)
        ├── base/
        │   ├── variables.css
        │   └── base.css
        ├── components/
        │   ├── accordion.css
        │   ├── activities.css
        │   ├── buttons.css
        │   ├── carousel.css
        │   ├── footer.css
        │   ├── hero.css
        │   ├── player.css
        │   ├── quote-box.css
        │   ├── sections.css
        │   ├── two-col.css
        │   └── video.css
        └── responsive/
            ├── accordion.css
            ├── activities.css
            ├── carousel.css
            ├── footer.css
            ├── hero.css
            ├── player.css
            ├── quote-box.css
            ├── sections.css
            ├── two-col.css
            └── video.css
```

## 🏗️ Arquitetura

| Camada | Papel |
|---|---|
| `index.html` | Shell mínimo com placeholders para cada seção |
| `sections/` | Arquivos HTML parciais — um por seção da página |
| `html-loader.js` | Carrega e injeta as seções HTML via `fetch` |
| `main.js` | Importa e inicializa todos os módulos JS (ES Modules) |
| `modules/` | Cada arquivo JS tem uma única responsabilidade (SRP) |
| `storage.js` | Centraliza lógica de sessionStorage reutilizada (DRY) |
| `main.css` | Importa todos os estilos base + componentes (`@import`) |
| `responsive.css` | Importa estilos responsivos por componente (`@import`) |
| `base/` | Variáveis CSS e estilos globais |
| `components/` | Um arquivo CSS por componente visual |
| `responsive/` | Breakpoints isolados por componente |

## 🚀 Como usar

1. Use a extensão **Live Server** no VS Code para servir o projeto
2. Ou qualquer servidor HTTP local (`npx serve`, `python -m http.server`, etc.)

> **Nota:** o projeto usa ES Modules e carrega seções HTML via `fetch`. É obrigatório servir via HTTP (Live Server ou similar) — abrir `index.html` direto no navegador não funciona.

## 🎨 Design Tokens

Todos os tokens ficam centralizados em `src/styles/base/variables.css`.

| Token | Variável | Valor |
|---|---|---|
| Verde primário | `--primary` | `#76B900` |
| Fundo escuro | `--bg-dark` | `#0b0e0c` |
| Fundo claro | `--bg-light` | `#F7F8F5` |
| Borda componentes | `--border-card` | `#E5E7EB` |
| Sombra leve | `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` |
| Raio padrão | `--radius` | `0.75rem` |
| Container | `--container` | `64rem` |
| Fonte | — | Inter (400–800) |

## 📐 Unidades CSS

| Contexto | Unidade |
|---|---|
| Espaçamentos, tamanhos, fontes | `rem` (base 16px) |
| Bordas (`border-width`) | `px` |
| Sombras (`box-shadow`) | `px` |
| Media queries | `px` |
| Transforms | `px` |

## 📱 Breakpoints

| Breakpoint | Largura |
|---|---|
| Desktop grande | > 1280px |
| Desktop pequeno | ≤ 1280px |
| Tablet | ≤ 1024px |
| Mobile | ≤ 768px |
| Mobile pequeno | ≤ 480px |

## 🧩 Decisões Técnicas

### Zero frameworks — HTML, CSS e JS puros

O projeto foi construído sem React, Vue, Sass ou qualquer bundler. A decisão mantém a complexidade baixa, elimina dependências externas e garante que o resultado final é compreensível por qualquer desenvolvedor front-end.

### ES Modules nativos (`type="module"`)

JavaScript usa `import`/`export` nativos do navegador em vez de um bundler (Webpack, Vite). Cada módulo tem escopo isolado automaticamente, sem poluir o escopo global.

### CSS `@import` como orquestrador

`main.css` e `responsive.css` funcionam como arquivos-índice que apenas importam os módulos. Isso replica o padrão de barrels sem precisar de pré-processador, mantendo a ordem de carregamento explícita.

### HTML parcial via `fetch` + `innerHTML`

Como HTML puro não suporta includes nativos, as seções da página foram extraídas para `src/sections/*.html` e são carregadas via `fetch` no `html-loader.js`. O `main.js` executa `await loadAllSections()` antes de inicializar os módulos, garantindo que o DOM completo esteja pronto. Isso reduziu o `index.html` de ~507 para ~30 linhas.

### `sessionStorage` para persistência de estado

Respostas das atividades (discursiva e objetiva) e o estado do feedback (aberto/fechado) são salvos em `sessionStorage`. A escolha por `sessionStorage` em vez de `localStorage` é intencional: o estado se reseta ao fechar a aba, replicando o comportamento esperado de uma plataforma educacional onde cada sessão é independente.

### Módulo `storage.js` centralizado (DRY)

As funções `saveState` e `loadState` ficam em um único arquivo compartilhado. Tanto `discursive-activity.js` quanto `objective-activity.js` importam desse módulo, evitando duplicação de lógica de serialização/parse.

### `rem` como unidade padrão

Todos os valores dimensionais (espaçamentos, tamanhos, fontes, border-radius) usam `rem` com base 16px, garantindo escalabilidade e acessibilidade. Exceções deliberadas mantidas em `px`:
- **Bordas** — valores subpixel (1px, 1.5px, 2px) perdem definição em rem
- **Box-shadows** — são efeitos visuais decorativos, não precisam escalar
- **Media queries** — `rem` em media queries tem comportamento inconsistente entre navegadores
- **Transforms** — deslocamentos precisos (translate) precisam de valores absolutos

### CSS Custom Properties para design tokens

Todas as cores, raios, sombras e tamanhos de container estão centralizados em `:root` dentro de `variables.css`. Nenhum valor hardcoded existe nos arquivos de componente — qualquer ajuste visual é feito em um único lugar.

### Responsivo isolado por componente

Em vez de um único arquivo `responsive.css` com centenas de linhas, cada componente tem seu próprio arquivo de breakpoints em `responsive/`. Ao editar a responsividade do carousel, por exemplo, só é necessário abrir `responsive/carousel.css`.

### Uma função, uma responsabilidade (SRP)

Cada módulo JS controla exatamente um componente: `accordion.js` cuida só do accordion, `carousel.js` só do carrossel, etc. O `main.js` funciona apenas como orquestrador — importa e chama `init` de cada módulo, sem lógica própria.
