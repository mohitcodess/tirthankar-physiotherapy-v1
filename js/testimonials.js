document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    const dotsContainer = document.getElementById('testimonial-dots');
    
    if (slides.length === 0) return;

    let currentSlide = 0;
    let autoplayInterval;

    // Create pagination dots
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.className = `h-2.5 rounded-full transition-all duration-300 ${idx === 0 ? 'w-6 bg-teal-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'}`;
            dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        });
    }

    const updateDots = () => {
        if (!dotsContainer) return;
        const dots = dotsContainer.querySelectorAll('button');
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.className = 'h-2.5 w-6 bg-teal-600 rounded-full transition-all duration-300';
            } else {
                dot.className = 'h-2.5 w-2.5 bg-slate-300 hover:bg-slate-400 rounded-full transition-all duration-300';
            }
        });
    };

    const goToSlide = (n) => {
        slides.forEach((slide, idx) => {
            if (idx === n) {
                slide.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
                slide.classList.add('opacity-100');
            } else {
                slide.classList.add('hidden', 'opacity-0', 'pointer-events-none');
                slide.classList.remove('opacity-100');
            }
        });
        currentSlide = n;
        updateDots();
    };

    const nextSlide = () => {
        let target = currentSlide + 1;
        if (target >= slides.length) {
            target = 0;
        }
        goToSlide(target);
    };

    const prevSlide = () => {
        let target = currentSlide - 1;
        if (target < 0) {
            target = slides.length - 1;
        }
        goToSlide(target);
    };

    // Button event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });
    }

    // Autoplay setup
    const startAutoplay = () => {
        autoplayInterval = setInterval(nextSlide, 5000);
    };

    const resetAutoplay = () => {
        clearInterval(autoplayInterval);
        startAutoplay();
    };

    // Pause autoplay on hover
    const sliderContainer = document.getElementById('testimonials-slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
        sliderContainer.addEventListener('mouseleave', startAutoplay);
    }

    // Initialize slider
    goToSlide(0);
    startAutoplay();
});
