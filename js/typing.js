/* ==========================================================================
   TYPING EFFECT SCRIPT (Efeito de Digitação)
   Carlos Augusto K. - Portfolio Pessoal
   ========================================================================== */

class TypeWriter {
    constructor(txtElement, words, wait = 3000) {
        this.txtElement = txtElement;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        // Índice atual da palavra
        const current = this.wordIndex % this.words.length;
        // Obter texto completo da palavra atual
        const fullTxt = this.words[current];

        // Verificar se está deletando
        if (this.isDeleting) {
            // Remover char
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            // Adicionar char
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        // Inserir texto no elemento
        this.txtElement.innerHTML = `<span class="txt">${this.txt}</span><span class="cursor">|</span>`;

        // Velocidade padrão de digitação
        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2; // Deleta mais rápido
        }

        // Se a palavra estiver completa
        if (!this.isDeleting && this.txt === fullTxt) {
            // Pausa no final da palavra escrita
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            // Mover para próxima palavra
            this.wordIndex++;
            // Pausa antes de digitar a próxima
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Estilo CSS para o cursor piscante do typewriter
const style = document.createElement('style');
style.innerHTML = `
    .cursor {
        font-weight: 300;
        color: var(--primary);
        animation: blink 0.7s infinite;
    }
    @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    const txtElement = document.querySelector('.typewriter');
    if (txtElement) {
        const words = JSON.parse(txtElement.getAttribute('data-words'));
        const wait = txtElement.getAttribute('data-wait');
        new TypeWriter(txtElement, words, wait);
    }
});
