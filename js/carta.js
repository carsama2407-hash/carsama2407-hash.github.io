// ===== Lógica del modal del mapa estelar =====
const modalEstelar = document.getElementById('modalEstelar');
const btnAbrirEstelar = document.getElementById('abrirModal');
const btnCerrarEstelar = document.getElementById('cerrarModal');
const modalContent = document.querySelector('.modal-content');

let shootingStarsInterval = null;

function openModal() {
    modalEstelar.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Bloquea el scroll de la página
    startModalBackground();
}

function closeModal() {
    modalEstelar.style.display = 'none';
    document.body.style.overflow = ''; // Libera el scroll
    stopModalBackground();
}

btnAbrirEstelar.addEventListener('click', openModal);
btnCerrarEstelar.addEventListener('click', closeModal);

// Cerrar al hacer clic fuera del contenido
modalEstelar.addEventListener('click', (event) => {
    if (event.target === modalEstelar) closeModal();
});

// Cerrar con la tecla Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalEstelar.style.display === 'block') closeModal();
});

// ===== Cielo estrellado dentro del modal =====

// 1. Estrellas fijas (titilantes) repartidas por todo el modal
function createStaticStars() {
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.classList.add('static-star');

        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 1;
        const delay = Math.random() * 5;
        const brightnessClass = Math.random() > 0.5 ? 'bright' : 'dim';

        star.classList.add(brightnessClass);
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${delay}s`;

        modalContent.appendChild(star);
    }
}

// 2. Estrellas fugaces (caen de arriba hacia abajo en diagonal)
function createShootingStar() {
    const star = document.createElement('div');
    star.classList.add('shooting-star');

    const startX = Math.random() * modalContent.offsetWidth;
    const startY = -20;

    star.style.left = `${startX}px`;
    star.style.top = `${startY}px`;

    const fallDuration = Math.random() * 2 + 1; // Entre 1 y 3 segundos
    star.style.animation = `shootingStarFall ${fallDuration}s linear forwards`;

    modalContent.appendChild(star);

    setTimeout(() => { star.remove(); }, fallDuration * 1000);
}

function startModalBackground() {
    // Evitar duplicar estrellas si el modal ya se abrió antes
    if (!modalContent.querySelector('.static-star')) {
        createStaticStars();
    }
    if (!shootingStarsInterval) {
        shootingStarsInterval = setInterval(createShootingStar, 2000);
    }
}

function stopModalBackground() {
    clearInterval(shootingStarsInterval);
    shootingStarsInterval = null;
}
