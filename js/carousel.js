let currentSlide = 0;
const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slide').length;
const indicadores = document.querySelectorAll('.indicador');
const btnAnterior = document.querySelector('.anterior');
const btnProximo = document.querySelector('.proximo');
const carrossel = document.querySelector('.carrossel'); // ajuste para a classe do seu container

const INTERVALO = 4000; // tempo em ms (4 segundos)
let timer;

function updateSlide() {
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    indicadores.forEach((indicador, index) => {
        indicador.classList.toggle('ativo', index === currentSlide);
    });
}

function proximoSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlide();
}

function iniciarAutoplay() {
    pararAutoplay(); // evita criar vários timers ao mesmo tempo
    timer = setInterval(proximoSlide, INTERVALO);
}

function pararAutoplay() {
    clearInterval(timer);
}

btnProximo.addEventListener('click', () => {
    proximoSlide();
    iniciarAutoplay(); // reinicia a contagem após o clique
});

btnAnterior.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlide();
    iniciarAutoplay();
});

indicadores.forEach((indicador, index) => {
    indicador.addEventListener('click', () => {
        currentSlide = index;
        updateSlide();
        iniciarAutoplay();
    });
});

// Opcional: pausa quando o mouse está sobre o carrossel
if (carrossel) {
    carrossel.addEventListener('mouseenter', pararAutoplay);
    carrossel.addEventListener('mouseleave', iniciarAutoplay);
}

// Opcional: pausa quando a aba não está visível
document.addEventListener('visibilitychange', () => {
    document.hidden ? pararAutoplay() : iniciarAutoplay();
});

iniciarAutoplay();