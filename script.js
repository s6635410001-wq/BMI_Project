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
    const btn = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    btn.classList.toggle("active");

    btn.innerHTML = menu.classList.contains("active") ? "✖" : "☰";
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

// const carousel = document.querySelector('.items-grid');
// const cards = document.querySelectorAll('.item-card');
// const next = document.querySelector('.carousel-btn.next');
// const prev = document.querySelector('.carousel-btn.prev');

// let index = 0;
// const cardWidth = cards[0].offsetWidth + 20;// ปรับตามขนาด card

// next.addEventListener('click', () => {
//     index++;

//     if (index >= cards.length) {
//         index = 0; // 🔥 วนกลับ
//     }

//     carousel.style.transform = `translateX(-${index * cardWidth}px)`;
// });

// prev.addEventListener('click', () => {
//     index--;

//     if (index < 0) {
//         index = cards.length - 1; // 🔥 วนกลับท้าย
//     }

//     carousel.style.transform = `translateX(-${index * cardWidth}px)`;
// });


// 1. ประกาศตัวแปรปกติ
const carousel = document.querySelector('.items-grid');
const cards = document.querySelectorAll('.item-card');
const next = document.querySelector('.carousel-btn.next');
const prev = document.querySelector('.carousel-btn.prev');

let index = 0;

// 2. ใช้ IF เช็คว่าต้องมีทั้ง carousel และ cards อย่างน้อย 1 ใบ ถึงจะเริ่มทำงาน
if (carousel && cards.length > 0) {
    
    // ย้ายการคำนวณ cardWidth มาไว้ข้างในนี้
    const cardWidth = cards[0].offsetWidth + 20;

    next.addEventListener('click', () => {
        index++;
        if (index >= cards.length) {
            index = 0; 
        }
        carousel.style.transform = `translateX(-${index * cardWidth}px)`;
    });

    // อย่าลืมปุ่ม prev ด้วยนะครับ (เผื่อคุณจะทำต่อ)
    if (prev) {
        prev.addEventListener('click', () => {
            index--;
            if (index < 0) {
                index = cards.length - 1;
            }
            carousel.style.transform = `translateX(-${index * cardWidth}px)`;
        });
    }
}


function updateCarousel() {
    // คำนวณความกว้างของ card ใบแรก + gap
    const cardWidth = cards[0].offsetWidth + 20; 
    carousel.style.transform = `translateX(-${index * cardWidth}px)`;
}

next.addEventListener('click', () => {
    index++;
    if (index > cards.length - 1) {
        index = 0; // วนกลับไปอันแรก
    }
    updateCarousel();
});

prev.addEventListener('click', () => {
    index--;
    if (index < 0) {
        index = cards.length - 1; // ไปอันสุดท้าย
    }
    updateCarousel();
});

// ปรับตำแหน่งใหม่ถ้ามีการขยายหน้าจอ
window.addEventListener('resize', updateCarousel);

// ฟังก์ชันหลักในการเลื่อน
function updateCarousel() {
    const cardWidth = cards[0].offsetWidth + 20; // ขนาด card + gap
    carousel.style.transform = `translateX(-${index * cardWidth}px)`;
}

next.addEventListener('click', () => {
    index++;
    
    // ถ้า index เกินจำนวน card ทั้งหมด (ลบด้วยจำนวนที่โชว์ในหน้าจอ เช่น โชว์ 3 ก็ลบ 3)
    // ในที่นี้สมมติว่าถ้าไปจนสุดแล้ว ให้กลับไปที่ 0
    if (index >= cards.length) { 
        index = 0; 
    }
    
    updateCarousel();
});

prev.addEventListener('click', () => {
    index--;
    
    // ถ้าถอยหลังจนเกินอันแรก ให้กระโดดไปอันสุดท้าย
    if (index < 0) {
        index = cards.length - 1; 
    }
    
    updateCarousel();
});

// ดักฟังการเปลี่ยนขนาดหน้าจอเพื่อให้คำนวณความกว้างใหม่
window.addEventListener('resize', updateCarousel);


document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.items-grid');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const originalCards = document.querySelectorAll('.item-card');
    
    if (!carousel || originalCards.length === 0) return;

    const itemsToShow = 3;
    const totalOriginal = originalCards.length;

    // --- ขั้นตอนที่ 1: Clone แบบระบุลำดับให้เป๊ะ (ห้ามสลับด้าน) ---
    
    // 1.1 ก๊อปปี้ชุดเริ่มไปไว้ท้าย (A, B, C)
    for (let i = 0; i < itemsToShow; i++) {
        const clone = originalCards[i].cloneNode(true);
        carousel.appendChild(clone);
    }
    
    // 1.2 ก๊อปปี้ชุดท้ายมาไว้หน้า (..., X, Y, Z) 
    // ต้องวนลูปถอยหลังแล้วใช้ prepend เพื่อให้ลำดับคงเดิม
    for (let i = 0; i < itemsToShow; i++) {
        const clone = originalCards[totalOriginal - 1 - i].cloneNode(true);
        carousel.prepend(clone);
    }

    // --- ขั้นตอนที่ 2: ตั้งค่าเริ่มต้น ---
    let index = itemsToShow; 
    let isMoving = false;

    function getCardWidth() {
        const card = carousel.querySelector('.item-card');
        const style = window.getComputedStyle(carousel);
        const gap = parseInt(style.gap) || 0;
        return card.offsetWidth + gap;
    }

    function updateCarousel(hasTransition = true) {
        const width = getCardWidth();
        // ใช้ ease-in-out และเวลา 0.4s เพื่อความสมูท
        carousel.style.transition = hasTransition ? 'transform 0.4s ease-in-out' : 'none';
        carousel.style.transform = `translateX(${-index * width}px)`;
    }

    // สั่งวาร์ปไปจุดเริ่ม (ข้อมูลจริงใบแรก)
    updateCarousel(false);

    // --- ขั้นตอนที่ 3: ปุ่มกด ---
    nextBtn.addEventListener('click', () => {
        if (isMoving) return;
        isMoving = true;
        index++;
        updateCarousel(true);
    });

    prevBtn.addEventListener('click', () => {
        if (isMoving) return;
        isMoving = true;
        index--;
        updateCarousel(true);
    });

    // --- ขั้นตอนที่ 4: จังหวะวาร์ปไร้รอยต่อ (The Warp) ---
    carousel.addEventListener('transitionend', () => {
        isMoving = false;

        // วาร์ปฝั่งขวา (Next จนสุดชุดหลอก)
        if (index >= totalOriginal + itemsToShow) {
            index = itemsToShow;
            updateCarousel(false);
        }

        // วาร์ปฝั่งซ้าย (Prev จนถึงขอบชุดหลอก)
        if (index <= 0) {
            index = totalOriginal;
            updateCarousel(false);
        }
    });

    window.addEventListener('resize', () => {
        updateCarousel(false);
    });
});




function displayFoodList() {
    const foodList = document.getElementById('foodList'); // ดึงค่าจาก ID ที่เพิ่งสร้าง
    
    if (!foodList) return; // กันพังถ้าหา ID ไม่เจอ

    if (foodItems.length === 0) {
        foodList.innerHTML = '<p class="empty-state">ยังไม่มีข้อมูลอาหาร</p>';
        return;
    }

    foodList.innerHTML = foodItems.map(item => `
        <div class="food-item">
            <div class="food-item-info">
                <div class="food-item-name">${item.name}</div>
                <div class="food-item-details">
                    <span>⚡ ${item.calories} kcal</span> | 
                    <span>🥩 ${item.protein}g</span> | 
                    <span>🍞 ${item.carbs}g</span>
                </div>
            </div>
            <div class="food-item-actions">
                <button class="btn-edit" onclick="editFood(${item.id})">แก้ไข</button>
                <button class="btn-delete" onclick="deleteFood(${item.id})">ลบ</button>
            </div>
        </div>
    `).join('');
}