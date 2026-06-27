# Relatório Técnico: Desenvolvimento de Website de Portfólio Pessoal
**Disciplina:** Desenvolvimento Web / Front-End  
**Autor:** Carlos Augusto Kviatkowsky  
**E-mail:** carloskviatkowsky@gmail.com  
**GitHub:** [github.com/CarlosCAK](https://github.com/CarlosCAK)  
**Cargo:** Desenvolvedor Full Stack  
**Tecnologias Foco:** Next.js, Java Spring, PostgreSQL, Oracle DB, Golang  
**Projeto:** Website de Portfólio Pessoal Responsivo e Interativo  

---

## 1. Introdução

Este relatório técnico descreve o processo de planejamento, design, desenvolvimento e otimização do website de **Portfólio Pessoal** desenvolvido para Carlos Augusto Kviatkowsky, com o objetivo de demonstrar os conhecimentos práticos adquiridos na disciplina e focar no seu perfil profissional como **Desenvolvedor Full Stack**.

O portfólio destaca três projetos reais de desenvolvimento de software em seu diretório de trabalho:
1.  **API Imobiliária (Back-End)**: API robusta desenvolvida em Java Spring Boot e PostgreSQL.
2.  **ToDo List App (Front-End)**: Uma aplicação interativa para organização de tarefas.
3.  **ToDo API (Back-End)**: API RESTful desenvolvida em Node.js e MongoDB para persistência de dados.

O website foi estruturado utilizando conceitos de semântica HTML5, estilização responsiva moderna com CSS3 e controle de interação dinâmico com JavaScript puro (Vanilla JS), projetado sob rígidas práticas de UX (User Experience) e SEO.

---

## 2. Escolhas de Design e Identidade Visual

A identidade visual foi desenvolvida com foco em modernidade, legibilidade e profissionalismo, utilizando um estilo estético limpo (clean) com toques de "Glassmorphism" nos menus e painéis suspensos.

### 2.1 Paleta de Cores
O projeto incorpora suporte nativo a dois temas de cores (Claro e Escuro), gerenciados dinamicamente via variáveis CSS (Custom Properties):

| Elemento | Tema Claro (Light Mode) | Tema Escuro (Dark Mode) |
| :--- | :--- | :--- |
| **Fundo Principal** | `#f8fafc` (Slate 50) | `#0f172a` (Slate 900) |
| **Fundo Secundário (Cards)** | `#ffffff` (Branco Puro) | `#1e293b` (Slate 800) |
| **Texto Principal** | `#0f172a` (Slate 900) | `#f8fafc` (Slate 50) |
| **Cor Primária (Accent)** | `#6366f1` (Indigo 500) | `#818cf8` (Indigo 400) |
| **Cor Secundária** | `#06b6d4` (Cyan 500) | `#22d3ee` (Cyan 400) |
| **Linhas de Borda** | `#e2e8f0` (Slate 200) | `#334155` (Slate 700) |

### 2.2 Tipografia
Foram utilizadas fontes do repositório *Google Fonts*:
*   **Outfit**: Empregada para títulos e logotipos por sua geometria moderna, transmitindo um visual amigável e refinado.
*   **Inter**: Fonte padrão para o texto corrido (body text) devido ao seu excelente desempenho de legibilidade em telas digitais de qualquer dimensão.

---

## 3. Arquitetura do Site e Fluxo de Navegação

O website é composto por **quatro páginas interligadas**, permitindo uma navegação cíclica e linear através de rotas semânticas diretas:

```mermaid
graph TD
    index[index.html <br> Início] <--> sobre[sobre.html <br> Sobre Mim]
    index <--> projetos[projetos.html <br> Projetos]
    index <--> contato[contato.html <br> Contato]
    sobre <--> projetos
    sobre <--> contato
    projetos <--> contato
    
    style index fill:#6366f1,stroke:#fff,stroke-width:2px,color:#fff
    style sobre fill:#06b6d4,stroke:#fff,stroke-width:2px,color:#fff
    style projetos fill:#06b6d4,stroke:#fff,stroke-width:2px,color:#fff
    style contato fill:#06b6d4,stroke:#fff,stroke-width:2px,color:#fff
```

### 3.1 Estrutura de Diretórios
A organização de arquivos no repositório final inclui as dependências de front-end do portfólio e as pastas locais dos códigos-fonte dos projetos integrados:

```text
/
├── index.html            # Página inicial (Home)
├── sobre.html            # Trajetória, habilidades e timeline acadêmica/profissional
├── projetos.html         # Portfólio de projetos filtrável com lightbox de detalhes
├── contato.html          # Formulário de contato validado e informações de redes
├── css/
│   ├── style.css         # Design System global, variáveis de cores, reset, navbar e footer
│   ├── home.css          # Estilos específicos da página inicial (Hero e serviços)
│   ├── about.css         # Estilos da página sobre mim (biografia, skills e timeline)
│   ├── projects.css      # Estilos da página de projetos (grade, filtros e modal)
│   └── contact.css       # Estilos da página de contato (formulário, inputs e feedbacks)
├── js/
│   ├── main.js           # Lógica comum (Alternador de temas dark/light, menu drawer mobile)
│   ├── typing.js         # Efeito Typewriter de digitação dinâmica da página inicial
│   ├── skills.js         # Animação de preenchimento das skills via IntersectionObserver
│   ├── projects.js       # Filtros da galeria e controle dinâmico do modal de detalhes
│   └── contact.js        # Validação do formulário de contato e simulação AJAX
├── img/
│   ├── avatar.jpg        # Imagem de perfil do desenvolvedor (Carlos)
│   ├── springboot.jpg    # Banner e logo do framework Spring Boot
│   └── nextjs.jpg        # Banner e logo do framework Next.js
└── docs/                 # Capturas de tela para documentação do projeto
    ├── desktop-home.png  # Captura de tela da página inicial em desktop
    ├── mobile-home.png   # Captura de tela da página inicial em mobile
    ├── desktop-sobre-mim.png # Captura de tela da página sobre mim em desktop
    ├── mobile-sobre-mim.png  # Captura de tela da página sobre mim em mobile
    ├── desktop-projetos.png  # Captura de tela da galeria de projetos em desktop
    ├── desktop-card-projeto.png # Captura de tela do modal de detalhes em desktop
    ├── mobile-projetos.png   # Captura de tela da galeria de projetos em mobile
    ├── mobile-card-projetos.png # Captura de tela do modal de detalhes em mobile
    ├── desktop-contact.png   # Captura de tela da página de contato em desktop
    └── mobile-contact.png    # Captura de tela da página de contato em mobile
```

---

## 4. Detalhamento dos Projetos Integrados

O portfólio expõe quatro projetos que cobrem o ecossistema full stack, divididos simetricamente entre front-ends modernos e APIs robustas de back-end:

1.  **API Imobiliária (Back-End)**
    *   **Repositório**: [jpgomesr/ProjetoFinalImobiliariaBack](https://github.com/jpgomesr/ProjetoFinalImobiliariaBack)
    *   **Tecnologias**: Java, Spring Boot, Spring Security (JWT), Hibernate, PostgreSQL.
    *   **Descrição**: API RESTful corporativa de controle imobiliário. Gerencia cadastros de imóveis, inquilinos, corretores credenciados e processa contratos de locação ou venda com persistência em PostgreSQL.
2.  **Interface Imobiliária (Front-End)**
    *   **Repositório**: [jpgomesr/ProjetoFinalImobiliariaFront](https://github.com/jpgomesr/ProjetoFinalImobiliariaFront)
    *   **Tecnologias**: Next.js, NextAuth, SSR, TailwindCSS, TypeScript.
    *   **Descrição**: Interface responsiva para o portal imobiliário. Implementa renderização server-side (SSR) para SEO de anúncios de imóveis, autenticação com NextAuth e filtros de busca avançados.
3.  **ToDo List App (Front-End)**
    *   **Repositório**: [viniciusmurara/ToDoFront](https://github.com/viniciusmurara/ToDoFront)
    *   **Tecnologias**: Next.js, NextAuth, Local Storage, Responsive.
    *   **Descrição**: Aplicação client-side moderna de produtividade para organização pessoal de tarefas diárias, com filtragem por status e persistência de dados.
4.  **ToDo API (Back-End)**
    *   **Repositório**: [viniciusmurara/ToDoAPI](https://github.com/viniciusmurara/ToDoAPI)
    *   **Tecnologias**: Java, Spring Boot, REST API, PostgreSQL, Hibernate.
    *   **Descrição**: Back-end modular desenvolvido em Java com Spring Boot e Hibernate, expondo endpoints RESTful para manipulação persistente e relatórios de tarefas de usuários com segurança integrada.

---

## 5. Implementação de Recursos Obrigatórios

### 5.1 Layout Responsivo
*   O menu principal recolhe-se em telas abaixo de `768px`, transformando-se em um ícone de menu hamburguer.
*   Ao clicar no menu, o JavaScript faz deslizar uma gaveta lateral (*slide-in mobile drawer*), mantendo a navegação acessível.
*   As seções organizadas em duas colunas no desktop empilham-se verticalmente no mobile para otimizar o espaço de rolagem e legibilidade.

### 5.2 Validação de Formulário via JavaScript
O formulário na página [contato.html](file:///C:/Users/Carlo/Documents/github/Mapa---Frontend/contato.html) possui uma lógica robusta em `js/contact.js`:
1.  **Validação em Tempo Real**: Os campos são validados nos eventos `input` e `blur` (quando o usuário clica fora).
2.  **Regex de E-mail**: Validação estrita do padrão de e-mail `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
3.  **Feedback Visual Imediato**: Utiliza classes CSS `.has-error` e `.has-success` para fornecer contornos visuais coloridos e mensagens textuais de erro apropriadas.
4.  **Simulação AJAX**: Exibe um indicador de carregamento (*spinner*) por 2 segundos ao enviar, seguido de um banner de sucesso temporário e reset do formulário.

### 5.3 Efeitos Interativos Utilizando JavaScript
Foram criados **cinco efeitos interativos** programados nativamente:
1.  **Alternador de Temas (Dark/Light Mode)**: Inverte todas as variáveis de cores globais do site e persiste a preferência no `localStorage` do navegador para visitas futuras.
2.  **Efeito Typewriter (Digitação Dinâmica)**: Digita, apaga e atualiza papéis profissionais de forma infinita na Hero Section da Home.
3.  **Filtro Dinâmico de Projetos**: Filtra as categorias de projetos (Front-End e Back-End) com transições suaves de opacidade e escala em `projetos.html`.
4.  **Modal com Detalhes (Lightbox)**: Ao clicar no projeto, abre uma janela modal centralizada contendo imagens de alta resolução, descrição expandida, tags técnicas e link dinâmico para o respectivo repositório no GitHub.
5.  **Barras de Habilidades Dinâmicas**: Utiliza a `IntersectionObserver API` para detectar quando as barras de skills estão visíveis na tela do usuário e anima seu preenchimento de `0%` ao valor final automaticamente.

### 5.4 Conceitos de SEO Básico
*   **Tags Title e Meta Description Únicas**: Cada uma das 4 páginas possui títulos focados na seção e descrições personalizadas contendo palavras-chave relevantes.
*   **Hierarquia de Cabeçalhos**: Apenas um elemento `<h1>` principal por página, com subseções demarcadas rigorosamente por `<h2>`, `<h3>` e `<h4>`.
*   **Acessibilidade**: Imagens com descrições `alt` detalhadas e botões com `aria-label`.

---

## 6. Desafios Enfrentados e Soluções

1.  **Persistência de Tema e Carregamento Fluido**:
    *   *Desafio*: Quando o usuário recarregava a página sob o tema escuro, ocorria um efeito "flash" branco inicial antes do JavaScript ser interpretado.
    *   *Solução*: Otimizou-se a ordem de leitura do script, executando a lógica de recuperação do `localStorage` imediatamente antes da renderização do body (ou estruturando o CSS com transições suaves que amenizam a mudança repentina).
2.  **Animação das Skills no Scroll**:
    *   *Desafio*: Se as barras fossem preenchidas no carregamento da página, o usuário não veria a animação caso as barras ficassem na metade inferior da página.
    *   *Solução*: Implementou-se a `IntersectionObserver API` em `js/skills.js`, permitindo disparar a classe de preenchimento individual apenas quando a seção de habilidades cruza o viewport do usuário.

---

## 7. Conclusão

O projeto atinge plenamente todos os objetivos acadêmicos propostos. A organização modular dos arquivos (HTML, CSS e JS estruturados separadamente) facilita a manutenção e expansão contínua do portfólio. As técnicas de otimização aplicadas garantem um website rápido, moderno e compatível com múltiplos tamanhos de tela.


## Imagens do site pronto


### Página inicial desktop

![Página inicial desktop](docs/desktop-home.png)

### Página inicial mobile

![Página inicial mobile](docs/mobile-home.png)


### Página de contato desktop

![Página de contato desktop](docs/desktop-contact.png)

### Página de contato mobile

![Página de contato mobile](docs/mobile-contact.png)

### Página de projetos desktop

![Página de projetos desktop](docs/desktop-projetos.png)
![Modal do projeto desktop](docs/desktop-card-projeto.png)

### Página de projetos mobile

![Página de projetos mobile](docs/mobile-projetos.png)
![Modal do projeto mobile](docs/mobile-card-projetos.png)


### Página sobre mim desktop

![Sobre mim desktop](docs/desktop-sobre-mim.png)


### Página sobre mim mobile

![Sobre mim mobile](docs/mobile-sobre-mim.png)
