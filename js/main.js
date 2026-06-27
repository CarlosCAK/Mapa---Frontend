/* ==========================================================================
   MAIN JAVASCRIPT (Geral & Comum a Todas as Páginas)
   Carlos Augusto K. - Portfolio Pessoal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Executa as inicializações comuns
    initTheme();
    initMobileMenu();
    highlightActiveLink();
});

/**
 * Controle de Tema (Dark / Light Mode) com localStorage
 */
function initTheme() {
    const themeBtn = document.getElementById('theme-btn');
    if (!themeBtn) return;

    // Verifica preferência anterior salva ou preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }

    // Evento de clique para alternar o tema
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        localStorage.setItem('theme', currentTheme);
        
        // Efeito de feedback visual sutil
        themeBtn.style.transform = 'scale(0.9) rotate(15deg)';
        setTimeout(() => {
            themeBtn.style.transform = '';
        }, 150);
    });
}

/**
 * Menu Hamburger / Gaveta de Navegação Mobile
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        menuBtn.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && e.target !== menuBtn) {
            menuBtn.classList.remove('open');
            navLinks.classList.remove('open');
        }
    });

    // Fecha o menu ao redimensionar a tela para desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
            menuBtn.classList.remove('open');
            navLinks.classList.remove('open');
        }
    });
}

/**
 * Destaca o link ativo no menu com base na URL atual
 */
function highlightActiveLink() {
    const links = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
    
    // Obtém o nome do arquivo atual (ex: 'index.html')
    const currentPage = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    links.forEach(link => {
        const linkHref = link.getAttribute('href');
        // Se a URL bater, ou se estiver na raiz e for index.html
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}
