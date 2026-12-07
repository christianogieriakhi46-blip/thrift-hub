const track = document.querySelector('.hero-slides');
const slides = document.querySelectorAll('.hero-slide');
const dotsBox = document.querySelector('.hero-dots');
const hero = document.querySelector('.thrift-hero');

let index = 0;
let timer;

// build one dot per slide
slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => {
        goTo(i);
        restart();
    });
    dotsBox.appendChild(dot);
});
const dots = dotsBox.querySelectorAll('span');

function goTo(i) {
    index = i;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(d => d.classList.remove('active'));
    dots[index].classList.add('active');
}

function next() {
    goTo((index + 1) % slides.length);
}

function start() { timer = setInterval(next, 4000); }
function restart() { clearInterval(timer); start(); }

// pause while the mouse is over the hero
hero.addEventListener('mouseenter', () => clearInterval(timer));
hero.addEventListener('mouseleave', start);

goTo(0);
start();