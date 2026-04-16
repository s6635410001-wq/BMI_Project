// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Validation
        if (!name || !email || !subject || !message) {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน');
            return;
        }

        // Store contact message (in real app, this would be sent to server)
        const contactData = {
            name,
            email,
            phone,
            subject,
            message,
            sentDate: new Date().toISOString()
        };

        // Save to MySQL
        fetch('contact_process.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(contactData)
        })
        .then(response => response.text())
        .then(data => {
            alert('ขอบคุณที่ติดต่อเรา เราจะตอบกลับให้เร็วที่สุด');
            contactForm.reset();
        })
        .catch(error => {
            alert('เกิดข้อผิดพลาด กรุณาลองใหม่');
            console.error(error);
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Contact page loaded');
});

function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    const btn = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    btn.classList.toggle("active");

    btn.innerHTML = menu.classList.contains("active") ? "✖" : "☰";
}