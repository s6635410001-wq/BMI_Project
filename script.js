// Mobile Menu Toggle
const navMenu = document.querySelector('.nav-menu');
const navToggle = document.querySelector('.nav-toggle');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Slider functionality
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
let currentSlide = 0;
const totalSlides = 3;

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    });
}

function updateSlider() {
    // Update slider content here
    console.log('Current slide:', currentSlide);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active Menu รองรับ php
document.addEventListener('DOMContentLoaded', () => {
    const CurrentPage = window.location.pathname.split('/').pop();

    const navLinks = document.querySelectorAll('.nav-menua a');

    navLinks.forEach(Link => {
        const linkPage = Link.getAttribute('href');

        if (linkPagePage === CurrentPage) {
            link.classList.add('active');
        }
    });

    console.log('Calforlife webpage loaded');
});
