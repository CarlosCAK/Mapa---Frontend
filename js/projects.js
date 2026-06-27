/* ==========================================================================
   PROJECTS INTERACTIVITY (Filtros & Modal de Detalhes)
   Carlos Augusto Kviatkowsky - Portfolio Pessoal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initProjectModal();
});

// Banco de dados interno de projetos para alimentar o modal dinamicamente
const projectsData = {
    'imobiliaria-back': {
        title: 'API Imobiliária (Back-End)',
        category: 'back',
        image: 'img/springboot.jpg',
        tags: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL', 'Hibernate'],
        description: 'Um sistema robusto de back-end desenvolvido para o gerenciamento completo de transações imobiliárias. A aplicação provê endpoints RESTful seguros para controle de cadastro de imóveis, registro de clientes (proprietários e inquilinos), corretores associados e processamento de contratos de locação ou venda. Construído com Java e o ecossistema Spring (Spring Boot, Spring Security JWT, Spring Data JPA) integrado a um banco de dados relacional PostgreSQL.',
        github: 'https://github.com/jpgomesr/ProjetoFinalImobiliariaBack'
    },
    'imobiliaria-front': {
        title: 'Interface Imobiliária (Front-End)',
        category: 'front',
        image: 'img/nextjs.jpg',
        tags: ['Next.js', 'NextAuth', 'SSR', 'TailwindCSS', 'TypeScript'],
        description: 'Interface de usuário moderna e de alto desempenho desenvolvida para o portal de imobiliária. A aplicação provê controle completo de listagem de imóveis, filtros de busca integrados (por tipo de imóvel, preço, localização) e autenticação de usuários via NextAuth. Desenvolvida em Next.js para renderização Server-Side Rendering (SSR) e integração fluida de dados com a API RESTful.',
        github: 'https://github.com/jpgomesr/ProjetoFinalImobiliariaFront'
    },
    'todo-front': {
        title: 'ToDo List Application (Front-End)',
        category: 'front',
        image: 'img/nextjs.jpg',
        tags: ['NEXT JS', 'NEXT AUTH', 'JavaScript ES6', 'Local Storage', 'Responsive'],
        description: 'Interface web moderna e responsiva de gerenciamento de tarefas pessoais (ToDo List). A aplicação permite que o usuário adicione novas tarefas, edite o título, defina níveis de prioridade, exclua itens e marque como concluído. Conta com filtros rápidos por status (todas, pendentes e concluídas), além de persistência de dados local do navegador com a Web Storage API (localStorage), garantindo que as informações não se percam após recarregar.',
        github: 'https://github.com/viniciusmurara/ToDoFront'
    },
    'todo-back': {
        title: 'ToDo API (Back-End)',
        category: 'back',
        image: 'img/springboot.jpg',
        tags: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL', 'Hibernate'],
        description: 'Interface de Programação de Aplicações (API) robusta desenvolvida para servir como o motor de regras de negócio de sistemas ToDo List. Suporta operações completas de CRUD de tarefas, controle de usuários com criptografia de senhas, validações de requisição e persistência de dados utilizando o banco NoSQL MongoDB. Conta com controle de sessão seguro e tokens JWT.',
        github: 'https://github.com/viniciusmurara/ToDoAPI'
    }
};

/**
 * Sistema de Filtro de Projetos (Efeito Interativo 1)
 */
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões e adiciona ao atual
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                // Animação suave ao filtrar
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(10px)';

                setTimeout(() => {
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.classList.remove('hide');
                        // Força reflow para aplicar transição de entrada
                        void card.offsetWidth;
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    } else {
                        card.classList.add('hide');
                    }
                }, 300);
            });
        });
    });
}

/**
 * Sistema de Modal de Detalhes dos Projetos (Efeito Interativo 2)
 */
function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const detailButtons = document.querySelectorAll('.js-open-detail');
    const overlayLinks = document.querySelectorAll('.project-overlay-link');

    if (!modal || !modalClose) return;

    // Elementos internos do modal a serem preenchidos
    const modalImg = modal.querySelector('.modal-img-box img');
    const modalTitle = modal.querySelector('.modal-title');
    const modalTags = modal.querySelector('.modal-tags');
    const modalDesc = modal.querySelector('.modal-description');
    const modalGithubBtn = modal.querySelector('.modal-body .project-links a');

    // Função para abrir o modal com dados específicos
    const openModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data) return;

        // Preenche as informações no modal
        modalImg.setAttribute('src', data.image);
        modalImg.setAttribute('alt', data.title);
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.description;
        
        // Define o link do GitHub correspondente
        if (modalGithubBtn) {
            modalGithubBtn.setAttribute('href', data.github);
        }

        // Limpa e reinsere as tags
        modalTags.innerHTML = '';
        data.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'project-tag';
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        // Adiciona classe para abrir
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Impede scroll do body
    };

    // Função para fechar o modal
    const closeModal = () => {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Restaura scroll do body
    };

    // Eventos nos botões "Ver Detalhes"
    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project');
            openModal(projectId);
        });
    });

    // Eventos nos ícones de lupa nas imagens (Overlay)
    overlayLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const card = link.closest('.project-card');
            const btn = card.querySelector('.js-open-detail');
            const projectId = btn.getAttribute('data-project');
            openModal(projectId);
        });
    });

    // Evento para fechar no botão 'X'
    modalClose.addEventListener('click', closeModal);

    // Evento para fechar clicando fora do modal (no overlay)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Evento para fechar com a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
}
