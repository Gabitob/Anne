const targetDate = new Date('November 1, 2026 00:00:00').getTime();

function updateCountdown() {
    const countdownEl = document.getElementById('countdown');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!countdownEl || !daysEl || !hoursEl || !minutesEl || !secondsEl) {
        return;
    }

    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        countdownEl.innerHTML = '<div class="time-box"><span class="number">CHEGOU!</span></div>';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}

if (document.getElementById('countdown')) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const carouselImages = document.querySelectorAll('.slide-frame img');
let currentIndex = 0;

if (lightbox && lightboxImg && carouselImages.length) {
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
}

const mainMenu = document.querySelector('.main-menu');
const menuToggle = document.querySelector('.menu-toggle');

if (mainMenu && menuToggle) {
    menuToggle.addEventListener('click', function() {
        const isOpen = mainMenu.classList.toggle('menu-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', function(event) {
        if (!mainMenu.contains(event.target)) {
            mainMenu.classList.remove('menu-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

