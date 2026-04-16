// Mobile Menu Toggle
const navMenu = document.querySelector('.nav-menu');
const navToggle = document.querySelector('.nav-toggle');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// ===== SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

function showSlide(index) {
    if (slides.length === 0) return;

    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

// ปุ่มถัดไป
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });
}

// ปุ่มก่อนหน้า
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });
}

// auto slide
if (slides.length > 0) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 3000);
}

// ===== Smooth scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Menu =====
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();

    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');

        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    console.log('CalDee loaded');
});

function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    const btn = document.getElementById("menuBtn"); // ✅ ใช้ตัวเดียวกับ HTML

    menu.classList.toggle("active");
    btn.classList.toggle("active"); // 🔥 ตัวนี้สำคัญสุด
}

// กดพื้นหลังเพื่อปิด
function closeMenu(e) {
    if (e.target.id === "fabMenu") {
        const menu = document.getElementById("fabMenu");
        const btn = document.getElementById("fabBtn");

        menu.classList.remove("active");
        btn.classList.remove("active");
    }
}
