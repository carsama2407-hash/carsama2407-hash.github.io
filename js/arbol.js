// ============================================================
// ÁRBOL 2027 · Interacciones
// ============================================================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== 1. Estrellas del cielo =====
const starsContainer = document.querySelector('.stars');
const STAR_COUNT = 38;

for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    const size = Math.random() * 2 + 1;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${2.5 + Math.random() * 3}s`;
    starsContainer.appendChild(star);
}

// ===== 2. Pétalos que caen =====
const petalsContainer = document.querySelector('.petals');
const PETAL_COUNT = 8;

for (let i = 0; i < PETAL_COUNT; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.setProperty('--x', `${5 + Math.random() * 90}%`);
    petal.style.setProperty('--s', `${8 + Math.random() * 8}px`);
    petal.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);
    petal.style.setProperty('--spin', `${180 + Math.random() * 360}deg`);
    petal.style.setProperty('--dur', `${9 + Math.random() * 8}s`);
    petal.style.setProperty('--delay', `${Math.random() * 10}s`);
    petalsContainer.appendChild(petal);
}

// ===== 3. Revelar meses y cierre al hacer scroll =====
const revealTargets = document.querySelectorAll('.roots-header, .month, .final');

if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -8% 0px'
    });

    revealTargets.forEach((el) => observer.observe(el));
} else {
    // Navegadores antiguos o usuarios con movimiento reducido: mostrar todo
    revealTargets.forEach((el) => el.classList.add('visible'));
}

// ===== 4. La raíz (línea) crece según el scroll =====
const timelineWrap = document.querySelector('.timeline-wrap');
let ticking = false;

function updateRootProgress() {
    const rect = timelineWrap.getBoundingClientRect();
    const anchor = window.innerHeight * 0.62; // la raíz avanza cuando cruza este punto de la pantalla
    const progress = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
    timelineWrap.style.setProperty('--progress', progress.toFixed(4));
    ticking = false;
}

function requestProgressUpdate() {
    if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateRootProgress);
    }
}

window.addEventListener('scroll', requestProgressUpdate, { passive: true });
window.addEventListener('resize', requestProgressUpdate);
updateRootProgress();
