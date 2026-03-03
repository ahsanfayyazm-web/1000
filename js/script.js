document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Hero Slider
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    let currentSlide = 0;
    const slideIntervalSpan = 5000;
    let slideInterval;

    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const sliderContainer = document.querySelector('.hero-slider');

    const showSlide = (index) => {
      slides.forEach(slide => slide.classList.remove('active'));
      slides[index].classList.add('active');
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    };

    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    };

    if (nextBtn) nextBtn.addEventListener('click', () => {
      nextSlide();
      resetInterval();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
      prevSlide();
      resetInterval();
    });

    const startInterval = () => {
      slideInterval = setInterval(nextSlide, slideIntervalSpan);
    };

    const resetInterval = () => {
      clearInterval(slideInterval);
      startInterval();
    };

    // Pause on hover
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
      sliderContainer.addEventListener('mouseleave', startInterval);
    }

    startInterval();
  }

  // Active Link in Settings
  const settingLinks = document.querySelectorAll('.settings-nav a');
  if (settingLinks.length > 0) {
    settingLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        settingLinks.forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
        // Setting panel toggling would happen here
      });
    });
  }
});
