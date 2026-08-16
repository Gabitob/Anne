const targetDate = new Date('November 1, 2026 00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = '<div class="time-box"><span class="number">CHEGOU!</span></div>';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const carouselImages = document.querySelectorAll('.slide-frame img');
let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    const fullSize = carouselImages[currentIndex].getAttribute('data-full');
    if (fullSize) {
        lightboxImg.src = fullSize;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function showNextImage() {
    currentIndex = (currentIndex + 1) % carouselImages.length;
    const fullSize = carouselImages[currentIndex].getAttribute('data-full');
    lightboxImg.src = fullSize;
}

function showPrevImage() {
    currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
    const fullSize = carouselImages[currentIndex].getAttribute('data-full');
    lightboxImg.src = fullSize;
}

carouselImages.forEach((img, index) => {
    img.addEventListener('click', function() {
        openLightbox(index);
    });
});

lightboxClose.addEventListener('click', function() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
});

lightboxPrev.addEventListener('click', function(e) {
    e.stopPropagation();
    showPrevImage();
});

lightboxNext.addEventListener('click', function(e) {
    e.stopPropagation();
    showNextImage();
});

lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

document.addEventListener('keydown', function(e) {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'Escape') {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    }
});

