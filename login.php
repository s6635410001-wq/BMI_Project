<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>เข้าสู่ระบบ - CalDee</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="auth.css">
</head>
<body>
    <!-- Header & Navigation -->
    <header class="header">
        <nav class="navbar">
            <div class="nav-container">
                <div class="logo">
                    <img src="img1.jpg" alt="CalDee">
                    <span>CalDee</span>
                </div>
                <ul class="nav-menu">
                    <li><a href="index.php">หน้าหลัก</a></li>
                    <li><a href="calculator.php">คำนวณแคลอรี่</a></li>
                    <li><a href="create-food.php">สร้างอาหาร</a></li>
                    <li><a href="blog.php">บทความ</a></li>
                    <li><a href="nutrition.php">ข้อมูลโภชนาการ</a></li>
                    <li><a href="menu.php">เมนูอาหาร</a></li>
                    <li><a href="contact.php">ติดต่อเรา</a></li>
                </ul>
            </div>
        </nav>
    </header>

    <!-- Login Section -->
    <section class="auth-section">
        <div class="auth-container">
            <div class="auth-box">
                <h1>เข้าสู่ระบบ</h1>
                <p class="auth-subtitle">เข้าสู่บัญชี CalDee ของคุณ</p>

                <form class="auth-form" id="loginForm" action="login_process.php" method="POST">
                    <div class="form-group">
                        <label for="login-email">อีเมล</label>
                        <input type="email" id="login-email" name="email" placeholder="กรุณากรอกอีเมล" required>
                    </div>

                    <div class="form-group">
                        <label for="login-password">รหัสผ่าน</label>
                        <input type="password" id="login-password" name="password" placeholder="กรุณากรอกรหัสผ่าน" required>
                    </div>

                    <div class="form-group checkbox">
                        <input type="checkbox" id="remember" name="remember">
                        <label for="remember">จำฉันไว้</label>
                    </div>

                    <button type="submit" class="btn-submit">เข้าสู่ระบบ</button>
                </form>

                <div class="auth-footer">
                    <p><a href="#">ลืมรหัสผ่าน?</a></p>
                    <p>ยังไม่มีบัญชี? <a href="register.php">สมัครสมาชิก</a></p>
                </div>
            </div>

            <div class="auth-image">
                <img src="https://via.placeholder.com/400x500" alt="Login">
                <h2>ยินดีต้อนรับกลับ</h2>
                <p>เข้าสู่ระบบเพื่อเริ่มวางแผนอาหารและติดตามสุขภาพของคุณ</p>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="footer-content">
            <div class="footer-section">
                <h4>ที่อยู่</h4>
                <p>19/1 ถ.เพชรเกษม  </p>
                <p>แขวงหนองค้างพลู เขตหนองแขม</p>
                <p>กรุงเทพมหานคร 10160</p>
            </div>
            <div class="footer-section">
                <h4>เวลาทำการ</h4>
                <p>วันอังคาร - วันเสาร์</p>
                <p>8:00 - 18:00 น.</p>
                <p>วันอาทิตย์ - วันจันทร์ - ปิด</p>
            </div>
            <div class="footer-section">
                <h4>ลิงก์</h4>
                <ul>
                    <li><a href="#">ข้อตกลงและเงื่อนไข</a></li>
                    <li><a href="#">นโยบายความเป็นส่วนตัว</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>Copyright © 2015 CalDee.com, All Rights Reserved.</p>
            <p>Developed by Triam Enterprise Co.,Ltd AND Resolute Management Services CO.,LTD.</p>
        </div>
    </footer>

    <script src="auth.js"></script>
</body>
</html>
