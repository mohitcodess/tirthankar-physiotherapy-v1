document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll-Reveal Animations (using IntersectionObserver)
    const reveals = document.querySelectorAll('.reveal');
    
    if (reveals.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Remove starting transform/opacity classes
                    entry.target.classList.remove(
                        'opacity-0', 
                        'translate-y-8', 
                        'translate-x-8', 
                        '-translate-x-8', 
                        'scale-95'
                    );
                    // Add active state styles
                    entry.target.classList.add(
                        'opacity-100', 
                        'translate-y-0', 
                        'translate-x-0', 
                        'scale-100'
                    );
                    observer.unobserve(entry.target); // Fire only once
                }
            });
        }, {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => revealObserver.observe(el));
    }

    // 2. Counter Animation on Scroll
    const statsSection = document.getElementById('why-choose-us');
    const counters = document.querySelectorAll('.counter-val');
    
    const runCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 1500; // Duration in ms
            const stepTime = 15;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, stepTime);
        });
    };

    if (statsSection && counters.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // 3. FAQ Accordion Toggle
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const button = item.querySelector('.faq-btn');
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-icon');

        if (button && content && icon) {
            button.addEventListener('click', () => {
                const isOpen = content.classList.contains('grid-rows-[1fr]');

                // Close all other FAQs for accordion behavior
                faqItems.forEach(otherItem => {
                    const otherContent = otherItem.querySelector('.faq-content');
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    if (otherContent && otherContent !== content) {
                        otherContent.classList.replace('grid-rows-[1fr]', 'grid-rows-[0fr]');
                        otherContent.classList.remove('mt-3');
                        if (otherIcon) otherIcon.classList.remove('rotate-180');
                    }
                });

                // Toggle current FAQ
                if (isOpen) {
                    content.classList.replace('grid-rows-[1fr]', 'grid-rows-[0fr]');
                    content.classList.remove('mt-3');
                    icon.classList.remove('rotate-180');
                } else {
                    content.classList.replace('grid-rows-[0fr]', 'grid-rows-[1fr]');
                    content.classList.add('mt-3');
                    icon.classList.add('rotate-180');
                }
            });
        }
    });

    // 4. Scroll-To-Top Button
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
                scrollTopBtn.classList.add('opacity-100', 'translate-y-0');
            } else {
                scrollTopBtn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
                scrollTopBtn.classList.remove('opacity-100', 'translate-y-0');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Booking Form Validation & Custom Success Toast
    const bookingForm = document.getElementById('booking-form');

    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `fixed bottom-24 right-5 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 text-white transition-all duration-300 translate-y-10 opacity-0 z-50 ${
            type === 'success' ? 'bg-teal-600' : 'bg-rose-600'
        }`;
        
        const iconSvg = type === 'success' 
            ? `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
            : `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;

        toast.innerHTML = `
            ${iconSvg}
            <span class="font-semibold text-sm">${message}</span>
        `;
        document.body.appendChild(toast);

        // Slide and fade in
        setTimeout(() => {
            toast.classList.remove('translate-y-10', 'opacity-0');
        }, 10);

        // Fade and remove after 4 seconds
        setTimeout(() => {
            toast.classList.add('translate-y-10', 'opacity-0');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    };

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('book-name').value.trim();
            const phone = document.getElementById('book-phone').value.trim();
            const email = document.getElementById('book-email').value.trim();
            const date = document.getElementById('book-date').value;
            const time = document.getElementById('book-time').value;

            // Simple validations
            if (!name) {
                showToast("Please enter your name", "error");
                return;
            }
            if (!phone || phone.length < 10) {
                showToast("Please enter a valid 10-digit phone number", "error");
                return;
            }
            if (!date) {
                showToast("Please select a preferred date", "error");
                return;
            }
            if (!time) {
                showToast("Please select a preferred time slot", "error");
                return;
            }

            // Success feedback
            showToast(`Thank you, ${name}! Your booking request for ${date} at ${time} has been received. We will call you to confirm shortly.`);
            bookingForm.reset();
        });
    }
});
