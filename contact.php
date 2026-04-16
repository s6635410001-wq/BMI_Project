<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ติดต่อเรา - CalDee</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="contact.css">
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

                <div class="auth-buttons">
                    <a href="login.php" class="btn-login">เข้าสู่ระบบ</a>
                    <a href="register.php" class="btn-register">สมัครสมาชิก</a>
                </div>

                <ul class="nav-menu">
                    <li><a href="index.php">หน้าหลัก</a></li>
                    <li><a href="calculator.php">คำนวณแคลอรี่</a></li>
                    <li><a href="create-food.php">สร้างอาหาร</a></li>
                    <li><a href="blog.php">บทความ</a></li>
                    <li><a href="nutrition.php">ข้อมูลโภชนาการ</a></li>
                    <li><a href="menu.php">เมนูอาหาร</a></li>
                    <li><a href="contact.php" class="active">ติดต่อเรา</a></li>
                </ul>
            </div>
        </nav>
    </header>

    <button id="menuBtn" class="menu-toggle" onclick="toggleMenu()">☰</button>

<div id="mobileMenu" class="mobile-menu">
    <div class="mobile-menu-inner">
        <a href="index.php">หน้าหลัก</a>
        <a href="calculator.php">คำนวณแคลอรี่</a>
        <a href="create-food.php">สร้างอาหาร</a>
        <a href="blog.php">บทความ</a>
        <a href="nutrition.php">ข้อมูลโภชนาการ</a>
        <a href="menu.php">เมนูอาหาร</a>
        <a href="contact.php">ติดต่อเรา</a>
    </div>
</div>

    <!-- Contact Section -->
    <section class="contact-section">
        <div class="contact-container">
            <h1>ติดต่อเรา</h1>
            <p class="contact-subtitle">เรายินดีที่จะได้ยินจากคุณ กรุณากรอกแบบฟอร์มด้านล่าง</p>

            <div class="contact-content">
                <!-- Contact Form -->
                <div class="contact-form-wrapper">
                    <form class="contact-form" id="contactForm">
                        <div class="form-group">
                            <label for="name">ชื่อ-นามสกุล</label>
                            <input type="text" id="name" name="name" placeholder="กรุณากรอกชื่อ-นามสกุล" required>
                        </div>

                        <div class="form-group">
                            <label for="email">อีเมล</label>
                            <input type="email" id="email" name="email" placeholder="กรุณากรอกอีเมล" required>
                        </div>

                        <div class="form-group">
                            <label for="phone">เบอร์โทรศัพท์</label>
                            <input type="tel" id="phone" name="phone" placeholder="กรุณากรอกเบอร์โทรศัพท์">
                        </div>

                        <div class="form-group">
                            <label for="subject">หัวข้อ</label>
                            <input type="text" id="subject" name="subject" placeholder="กรุณากรอกหัวข้อ" required>
                        </div>

                        <div class="form-group">
                            <label for="message">ข้อความ</label>
                            <textarea id="message" name="message" rows="6" placeholder="กรุณากรอกข้อความ" required></textarea>
                        </div>

                        <button type="submit" class="btn-submit">ส่งข้อความ</button>
                    </form>
                </div>

                <!-- Contact Info -->
                <div class="contact-info-wrapper">
                    <div class="contact-info-box">
                        <h3>ที่อยู่</h3>
                        <p>19/1 ถ.เพชรเกษม  </p>
                        <p>แขวงหนองค้างพลู เขตหนองแขม</p>
                        <p>กรุงเทพมหานคร 10160</p>
                    </div>

                    <div class="contact-info-box">
                        <h3>ติดต่อ</h3>
                        <p>📞 <a href="tel:098-765-4321">098-765-4321</a></p>
                        <p>✉️ <a href="mailto:caldee@gmail.com">caldee@gmail.com</a></p>
                        <p>📱 <a href="#">@caldee</a></p>
                        <p>LINE <a href="#">@caldee</a></p>
                    </div>

                    <div class="contact-info-box">
                        <h3>เวลาทำการ</h3>
                        <p>วันอังคาร - วันเสาร์</p>
                        <p>8:00 - 18:00 น.</p>
                        <p>วันอาทิตย์ - วันจันทร์ - ปิด</p>
                    </div>

                    <div class="contact-info-box">
                        <h3>ติดตามเรา</h3>
                        <div class="social-links">
                            <a href="#" class="social-icon">f</a>
                            <a href="#" class="social-icon">🐦</a>
                            <a href="#" class="social-icon">📷</a>
                            <a href="#" class="social-icon">▶️</a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Map Section -->
            <div class="map-section">
                <h2>ที่ตั้งของเรา</h2>
                <div class="map-container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.8421234567!2d110.36!3d13.64!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDM4JzI0LjAiTiAxMTDCsDIxJzM2LjAiRQ!5e0!3m2!1sen!2sth!4v1234567890" width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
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
            <p>Copyright © 2015 Caldee.com, All Rights Reserved.</p>
            <p>Developed by Triam Enterprise Co.,Ltd AND Resolute Management Services CO.,LTD.</p>
        </div>
    </footer>

    <script src="contact.js"></script>
    <script src="script.js"></script>

</body>
</html>
