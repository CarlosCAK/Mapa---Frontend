/* ==========================================================================
   SKILLS ANIMATION (Animação de Barras de Habilidade com Scroll Observer)
   Carlos Augusto K. - Portfolio Pessoal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initSkillsAnimation();
});

/**
 * Anima as barras de habilidades quando elas entram na janela de visualização (viewport)
 */
function initSkillsAnimation() {
    const skillFills = document.querySelectorAll('.skill-fill');
    if (!skillFills.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fillElement = entry.target;
                const widthValue = fillElement.getAttribute('data-width');
                
                fillElement.style.width = widthValue;
                
                observer.unobserve(fillElement);
            }
        });
    }, observerOptions);

    // Observa cada barra de habilidades
    skillFills.forEach(fill => {
        skillsObserver.observe(fill);
    });
}
