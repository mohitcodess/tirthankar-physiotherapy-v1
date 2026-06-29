document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('#mobile-menu a');
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section[id]');

    // 1. Sticky Navbar Behavior
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'py-3');
            header.classList.remove('bg-transparent', 'py-5');
        } else {
            header.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'py-3');
            header.classList.add('bg-transparent', 'py-5');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once initially

    // 2. Mobile Menu Toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenu.classList.contains('hidden');
            if (isExpanded) {
                mobileMenu.classList.remove('hidden');
                // Subtle transition delay for links
                setTimeout(() => {
                    mobileMenu.classList.remove('opacity-0', '-translate-y-4');
                }, 10);
            } else {
                mobileMenu.classList.add('opacity-0', '-translate-y-4');
                // Wait for animation to finish before adding hidden
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 200);
            }
        });

        // Close mobile menu on clicking any link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('opacity-0', '-translate-y-4');
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 200);
            });
        });
    }

    // 3. Active Nav Link Highlighting on Scroll
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section is in middle viewport
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Desktop navbar active state
                navLinks.forEach(link => {
                    const href = link.getAttribute('href');
                    if (href === `#${id}`) {
                        link.classList.add('text-teal-700', 'font-semibold');
                        link.classList.remove('text-slate-600');
                    } else {
                        link.classList.remove('text-teal-700', 'font-semibold');
                        link.classList.add('text-slate-600');
                    }
                });

                // Mobile navbar active state
                mobileLinks.forEach(link => {
                    const href = link.getAttribute('href');
                    if (href === `#${id}`) {
                        link.classList.add('bg-teal-50', 'text-teal-700', 'font-medium');
                        link.classList.remove('text-slate-600');
                    } else {
                        link.classList.remove('bg-teal-50', 'text-teal-700', 'font-medium');
                        link.classList.add('text-slate-600');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));
});
