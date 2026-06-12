document.addEventListener("DOMContentLoaded", () => {
    // Seleciona todos os elementos com a classe fade-in
    const observerItems = document.querySelectorAll('.fade-in');

    // Configuração inicial do CSS via JS para não piscar na tela
    observerItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    });

    // Observer para animar quando aparecer na tela
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Desobserva para animar apenas na primeira vez
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    });

    observerItems.forEach(item => {
        observer.observe(item);
    });
});