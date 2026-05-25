/*
    Funções do Carrossel (Ajuda do YT)
*/

const carrosel = document.getElementById('carrosel');
const dots     = document.querySelectorAll('.dot');
const total    = 4;
let current    = 0;
let timer;

function goTo(i) {
  current = (i + total) % total;
  carrosel.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, idx) => d.classList.toggle('active', idx === current));
}

function autoPlay() {
  timer = setInterval(() => goTo(current + 1), 4500);
}

function resetTimer() {
  clearInterval(timer);
  autoPlay();
}

document.getElementById('next').addEventListener('click', () => {
  goTo(current + 1);
  resetTimer();
});

document.getElementById('prev').addEventListener('click', () => {
  goTo(current - 1);
  resetTimer();
});

dots.forEach(d => {
  d.addEventListener('click', () => {
    goTo(+d.dataset.i);
    resetTimer();
  });
});

autoPlay();