// seu_app/static/seu_app/js/scripts.js

// JavaScript para contato.html
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
            contactForm.reset();
        });
    }

    const whatsappButton = document.querySelector('.whatsapp-button');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', () => {
            setTimeout(() => {
                console.log('Botão WhatsApp clicado! Abrindo chat...');
            }, 100);
        });
    }
});