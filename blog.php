<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>บทความ - CalDee</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="blog.css">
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
                    <li><a href="blog.php" class="active">บทความ</a></li>
                    <li><a href="nutrition.php">ข้อมูลโภชนาการ</a></li>
                    <li><a href="menu.php">เมนูอาหาร</a></li>
                    <li><a href="contact.php">ติดต่อเรา</a></li>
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

    <!-- Blog Section -->
    <section class="blog-section">
        <div class="blog-container">
            <h1>บทความล่าสุด</h1>
            <p class="blog-subtitle">เรียนรู้เคล็ดลับการกินอาหารเพื่อสุขภาพและการลดน้ำหนัก</p>

            <!-- Search & Filter -->
            <div class="blog-controls">
                <input type="text" id="searchInput" placeholder="ค้นหาบทความ..." class="search-box">
                <select id="categoryFilter" class="category-filter">
                    <option value="">ทั้งหมด</option>
                    <option value="health">สุขภาพ</option>
                    <option value="diet">การลดน้ำหนัก</option>
                    <option value="nutrition">โภชนาการ</option>
                    <option value="recipe">สูตรอาหาร</option>
                </select>
            </div>

            <!-- Blog Grid -->
            <div class="blog-grid" id="blogGrid">
                <!-- Blog posts will be loaded here -->
            </div>

            <!-- Pagination -->
            <div class="pagination">
                <button class="page-btn prev-page">← ก่อนหน้า</button>
                <div class="page-numbers" id="pageNumbers"></div>
                <button class="page-btn next-page">ถัดไป →</button>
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

    <script src="blog.js"></script>
    <script src="script.js"></script>
</body>
</html>
