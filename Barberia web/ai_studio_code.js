// Inicializar animaciones AOS
AOS.init({
    duration: 1000,
    once: true,
});

// Lógica del Menú Móvil
const menuBtn = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Cerrar menú móvil al hacer click en un enlace
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Cambio de estilo del Navbar al hacer scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-black');
        nav.classList.remove('bg-black/80');
    } else {
        nav.classList.add('bg-black/80');
        nav.classList.remove('bg-black');
    }
});