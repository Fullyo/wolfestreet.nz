document.addEventListener('DOMContentLoaded', function() {
    // --- Element Selections (done once for efficiency) ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');
    const testimonialSlider = document.getElementById('testimonial-slider');
    const prevTestimonialBtn = document.getElementById('prev-testimonial');
    const nextTestimonialBtn = document.getElementById('next-testimonial');
    const backToTopButton = document.getElementById('back-to-top');
    const sliders = document.querySelectorAll('.slider-container');
    const sections = document.querySelectorAll('.fade-in-section');

    // --- Mobile Menu ---
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Tab Functionality ---
    if (tabLinks.length > 0 && tabContents.length > 0) {
        tabLinks.forEach(link => {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                const tabId = this.getAttribute('data-tab');

                tabLinks.forEach(innerLink => {
                    innerLink.classList.toggle('active', innerLink.getAttribute('data-tab') === tabId);
                });

                tabContents.forEach(content => {
                    content.classList.toggle('active', content.id === `tab-${tabId}`);
                });
            });
        });
    }

    // --- Testimonial Slider ---
    if (testimonialSlider && prevTestimonialBtn && nextTestimonialBtn) {
        const scrollAmount = () => {
            const card = testimonialSlider.querySelector('.testimonial-card');
            if (!card) return 0;
            const gap = parseInt(window.getComputedStyle(testimonialSlider).gap) || 0;
            if (window.innerWidth < 1024) {
                return card.offsetWidth + gap;
            }
            return testimonialSlider.offsetWidth / 2 + gap / 2;
        };

        prevTestimonialBtn.addEventListener('click', () => {
            testimonialSlider.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
        });
        nextTestimonialBtn.addEventListener('click', () => {
            testimonialSlider.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
        });
    }

    // --- Generic Image Sliders ---
    sliders.forEach(slider => {
        const images = slider.querySelectorAll('.slider-image');
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        if (images.length === 0 || !prevBtn || !nextBtn) return;

        let currentIndex = 0;

        function showImage(index) {
            images.forEach((img, i) => {
                img.classList.toggle('active', i === index);
            });
        }
        
        function showNext() {
            currentIndex = (currentIndex < images.length - 1) ? currentIndex + 1 : 0;
            showImage(currentIndex);
        }

        function showPrev() {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 1;
            showImage(currentIndex);
        }

        prevBtn.addEventListener('click', showPrev);
        nextBtn.addEventListener('click', showNext);
        
        slider.setAttribute('tabindex', '0');
        slider.style.outline = 'none';
        slider.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                showPrev();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                showNext();
            }
        });
    });

    // --- Back to Top Button ---
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            backToTopButton.style.display = (window.scrollY > 300) ? 'block' : 'none';
        });
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Fade-in Animation on Scroll ---
    if (sections.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            observer.observe(section);
        });
    }
});
