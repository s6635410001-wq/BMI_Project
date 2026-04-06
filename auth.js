// Register Form
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const terms = document.getElementById('terms').checked;

        // Validation
        if (!fullname || !email || !phone || !password || !confirmPassword) {
            e.preventDefault();
            alert('กรุณากรอกข้อมูลให้ครบถ้วน');
            return;
        }

        if (password !== confirmPassword) {
            e.preventDefault();
            alert('รหัสผ่านไม่ตรงกัน');
            return;
        }

        if (!terms) {
            e.preventDefault();
            alert('กรุณายอมรับข้อตกลงและเงื่อนไข');
            return;
        }
    });
}

// Login Form
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        if (!email || !password) {
            e.preventDefault();
            alert('กรุณากรอกข้อมูลให้ครบ');
            return;
        }   
    });
}