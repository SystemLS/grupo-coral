// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', e=>{
        e.preventDefault();
        document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior:'smooth' });
    });
});

// Fade-in scroll animation
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold:0.3 };
const appearOnScroll = new IntersectionObserver((entries, observer)=>{
    entries.forEach(entry=>{
        if(!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    });
}, appearOptions);
faders.forEach(fader=>appearOnScroll.observe(fader));

// Função para carrossel
function initCarousel(carouselSelector, trackSelector) {
    const carousel = document.querySelector(carouselSelector);
    if(!carousel) return;
    const track = carousel.querySelector(trackSelector);
    const slides = track.children;
    let index = 0;

    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');

    function update() {
        const width = carousel.offsetWidth;
        track.style.transform = `translateX(${-index*width}px)`;
    }

    nextBtn.addEventListener('click', ()=>{
        index = (index+1)%slides.length;
        update();
    });

    prevBtn.addEventListener('click', ()=>{
        index = (index-1+slides.length)%slides.length;
        update();
    });

    window.addEventListener('resize', update);
    update();
}

// Inicializa carrosséis
initCarousel('.fotos-carousel','.fotos-track');
initCarousel('.videos-carousel','.videos-track');

// Ocultar seção de vídeos se não houver vídeos
const videoSection = document.getElementById('videos');
const videoTrack = document.querySelector('.videos-track');
if(!videoTrack || videoTrack.children.length===0) videoSection.style.display='none';
else videoSection.style.display='block';
