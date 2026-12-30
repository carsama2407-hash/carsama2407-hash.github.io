// 1. Generador de corazones
const heartsContainer = document.getElementById('hearts-container');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();

    heartsContainer.appendChild(heart);

    setTimeout(() => { heart.remove(); }, 5000);
}
setInterval(createHeart, 300);

// 2. Lógica del carrusel
const inner = document.querySelector('.carousel-inner');
const cards = document.querySelectorAll('.card');
const carousel = document.querySelector('.carousel');
let index = 0;

const CAROUSEL_DELAY = 3500;

function updateCarousel() {
    inner.style.transform = `translateX(-${index * 100}%)`;
}

function goNext() {
    index = (index + 1) % cards.length;
    updateCarousel();
}

function goPrev() {
    index = (index - 1 + cards.length) % cards.length;
    updateCarousel();
}

function startCarousel() {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(goNext, CAROUSEL_DELAY);
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

document.getElementById('carousel-next').addEventListener('click', () => {
    goNext();
    startCarousel();
});

document.getElementById('carousel-prev').addEventListener('click', () => {
    goPrev();
    startCarousel();
});

let carouselInterval = setInterval(goNext, CAROUSEL_DELAY);

// Pausa al pasar el mouse por encima
carousel.addEventListener('mouseenter', stopCarousel);
carousel.addEventListener('mouseleave', startCarousel);

// En pantallas táctiles no existe mouseenter: reiniciamos el temporizador al tocar
carousel.addEventListener('touchstart', startCarousel, { passive: true });

// 3. Reproductor de música
const mainAudio = document.getElementById('main-audio');
const playPauseBtn = document.getElementById('play-pause');
const playIcon = document.getElementById('play-icon');
const progressCurrent = document.getElementById('progress-current');
const progressBar = document.querySelector('.progress-bar');
const currentTimeDisplay = document.getElementById('current-time');
const durationDisplay = document.getElementById('duration');
const loopBtn = document.getElementById('player-loop');
const prevBtn = document.getElementById('player-prev');
const nextBtn = document.getElementById('player-next');

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

function updatePlayIcon() {
    const playing = !mainAudio.paused;
    playIcon.textContent = playing ? '⏸' : '▶';
    playPauseBtn.setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
    playPauseBtn.setAttribute('aria-pressed', String(playing));
}

// Función Play/Pause
function togglePlay() {
    if (mainAudio.paused) {
        mainAudio.play().catch(() => {
            // El navegador puede bloquear la reproducción: se reintenta con otro clic
        });
    } else {
        mainAudio.pause();
    }
}

playPauseBtn.addEventListener('click', togglePlay);
mainAudio.addEventListener('play', updatePlayIcon);
mainAudio.addEventListener('pause', updatePlayIcon);

// Actualizar barra de progreso y tiempos
mainAudio.addEventListener('timeupdate', () => {
    const currentTime = mainAudio.currentTime;
    const duration = mainAudio.duration;
    const progressWidth = Number.isFinite(duration) && duration > 0
        ? (currentTime / duration) * 100
        : 0;

    progressCurrent.style.width = `${progressWidth}%`;
    progressBar.setAttribute('aria-valuenow', String(Math.round(progressWidth)));
    currentTimeDisplay.textContent = formatTime(currentTime);
});

// Cargar la duración total cuando los metadatos estén listos
mainAudio.addEventListener('loadedmetadata', () => {
    durationDisplay.textContent = formatTime(mainAudio.duration);
});

// Permitir hacer clic en la barra para adelantar/atrasar
progressBar.addEventListener('click', (e) => {
    const songDuration = mainAudio.duration;
    if (!Number.isFinite(songDuration) || songDuration <= 0) return;

    const rect = progressBar.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    mainAudio.currentTime = ratio * songDuration;
});

// Botón de repetir (loop)
loopBtn.addEventListener('click', () => {
    mainAudio.loop = !mainAudio.loop;
    loopBtn.classList.toggle('active', mainAudio.loop);
    loopBtn.setAttribute('aria-pressed', String(mainAudio.loop));
});

// Solo hay una canción: anterior y siguiente reinician la pista
function restartTrack() {
    mainAudio.currentTime = 0;
    if (mainAudio.paused) {
        mainAudio.play().catch(() => {});
    }
}

prevBtn.addEventListener('click', restartTrack);
nextBtn.addEventListener('click', restartTrack);
