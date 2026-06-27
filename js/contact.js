/* ==========================================================================
   CONTACT FORM VALIDATION (Validação e Envio de Formulário Interativo)
   Carlos Augusto K. - Portfolio Pessoal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

/**
 * Controla a validação do formulário e feedback de envio
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fields = {
        name: {
            input: document.getElementById('form-name'),
            validate: (value) => value.trim().length >= 3,
            errorMessage: 'O nome deve conter pelo menos 3 caracteres.'
        },
        email: {
            input: document.getElementById('form-email'),
            validate: (value) => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(value.trim());
            },
            errorMessage: 'Por favor, insira um e-mail válido.'
        },
        subject: {
            input: document.getElementById('form-subject'),
            validate: (value) => value.trim().length > 0,
            errorMessage: 'O assunto não pode estar em branco.'
        },
        message: {
            input: document.getElementById('form-message'),
            validate: (value) => value.trim().length >= 10,
            errorMessage: 'A mensagem deve conter pelo menos 10 caracteres.'
        }
    };

    const submitBtn = document.getElementById('btn-submit');
    const formFeedback = document.getElementById('form-feedback');

    // Validação em tempo real (on input / on blur)
    Object.keys(fields).forEach(key => {
        const field = fields[key];
        const inputElement = field.input;
        const formGroup = inputElement.closest('.form-group');

        const checkField = () => {
            const isValid = field.validate(inputElement.value);
            if (isValid) {
                formGroup.classList.remove('has-error');
                formGroup.classList.add('has-success');
            } else {
                formGroup.classList.remove('has-success');
                // Apenas exibe erro se o campo tiver conteúdo ou foi interagido
                if (inputElement.value.trim().length > 0) {
                    formGroup.classList.add('has-error');
                }
            }
            return isValid;
        };

        inputElement.addEventListener('input', checkField);
        inputElement.addEventListener('blur', checkField);
    });

    // Evento de envio do formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        
        // Esconde feedback anterior
        formFeedback.style.display = 'none';
        formFeedback.className = 'form-feedback';

        // Valida todos os campos antes de enviar
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            const inputElement = field.input;
            const formGroup = inputElement.closest('.form-group');
            const isValid = field.validate(inputElement.value);

            if (!isValid) {
                formGroup.classList.add('has-error');
                formGroup.classList.remove('has-success');
                isFormValid = false;
            } else {
                formGroup.classList.remove('has-error');
                formGroup.classList.add('has-success');
            }
        });

        if (!isFormValid) {
            // Exibe mensagem de erro geral
            formFeedback.textContent = 'Por favor, corrija os erros destacados antes de enviar.';
            formFeedback.classList.add('error');
            formFeedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        // Se o formulário for válido, simula o envio assíncrono (AJAX)
        simulateFormSubmission();
    });

    /**
     * Simula o envio do formulário com estado de carregamento e mensagem de sucesso
     */
    function simulateFormSubmission() {
        // Altera estado do botão de envio
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.setAttribute('disabled', 'true');
        submitBtn.style.opacity = '0.7';
        submitBtn.innerHTML = `
            <svg class="spinner" viewBox="0 0 24 24" style="width:18px; height:18px; animation: spin 1s linear infinite; fill:none; stroke:currentColor; stroke-width:3; margin-right: 0.5rem; display:inline-block; vertical-align:middle;">
                <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="10"></circle>
            </svg>
            Enviando...
        `;

        // Cria efeito spinner css dinamicamente se necessário
        if (!document.getElementById('spinner-style')) {
            const spinnerStyle = document.createElement('style');
            spinnerStyle.id = 'spinner-style';
            spinnerStyle.innerHTML = `
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(spinnerStyle);
        }

        // Simula atraso da rede (2 segundos)
        setTimeout(() => {
            // Restaura botão
            submitBtn.removeAttribute('disabled');
            submitBtn.style.opacity = '1';
            submitBtn.innerHTML = originalBtnText;

            // Exibe feedback de sucesso
            formFeedback.textContent = 'Mensagem enviada com sucesso! Entrarei em contato em breve.';
            formFeedback.classList.add('success');
            formFeedback.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Reseta o formulário e as classes de sucesso
            form.reset();
            Object.keys(fields).forEach(key => {
                const formGroup = fields[key].input.closest('.form-group');
                formGroup.classList.remove('has-success', 'has-error');
            });

            // Oculta feedback após 5 segundos
            setTimeout(() => {
                formFeedback.style.opacity = '0';
                formFeedback.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                    formFeedback.style.opacity = '';
                    formFeedback.style.transition = '';
                }, 500);
            }, 6000);

        }, 2000);
    }
}
