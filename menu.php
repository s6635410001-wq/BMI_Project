<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>เมนูอาหาร - CalDee</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="menu.css">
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
                    <li><a href="menu.php" class="active">เมนูอาหาร</a></li>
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

    <!-- Menu Section -->
    <section class="menu-section">
        <div class="menu-container">
            <h1>เมนูอาหารแนะนำ</h1>
            <p class="subtitle">เมนูอาหารสุขภาพที่สมดุลและอร่อย สำหรับแต่ละเป้าหมาย</p>

            <!-- Filter Section -->
            <div class="menu-filters">
                <div class="filter-group">
                    <label for="mealType">เลือกมื้ออาหาร:</label>
                    <!-- เลือกมื้ออาหาร -->
                    <select id="mealType" class="filter-select" ()">
                        <option value="">ทั้งหมด</option>
                        <option value="breakfast">อาหารเช้า</option>
                        <option value="lunch">อาหารกลางวัน</option>
                        <option value="dinner">อาหารเย็น</option>
                        <option value="snack">อาหารว่าง</option>
                    </select>
                </div>

                <div class="filter-group">
                    <label for="goal">เลือกเป้าหมาย:</label>
                    <!-- เลือกเป้าหมาย -->
                    <select id="goal" class="filter-select" ()">
                        <option value="">ทั้งหมด</option>
                        <option value="lose">ลดน้ำหนัก</option>
                        <option value="maintain">รักษาน้ำหนัก</option>
                        <option value="gain">เพิ่มน้ำหนัก</option>
                    </select>
                </div>

                <button class="btn-filter" onclick="filterMenus()">ค้นหา</button>
            </div>

            <!-- Menu Grid -->
            <div class="menu-grid" id="menuGrid">
                <!-- Menu items will be loaded here -->
            </div>

            <!-- Weekly Menu Plan -->
            <div class="weekly-plan-section">
                <h2>แผนอาหารรายสัปดาห์</h2>
                <div class="weekly-plan" id="weeklyPlan">
                    <!-- Weekly plan will be loaded here -->
                </div>
            </div>

            <!-- Meal Tips -->
            <div class="meal-tips-section">
                <h2>เคล็ดลับการทำอาหารสุขภาพ</h2>
                <div class="tips-grid">
                    <div class="tip-card">
                        <h3>🍳 วิธีปรุงอาหาร</h3>
                        <ul>
                            <li>ต้มหรือนึ่ง แทนการทอด</li>
                            <li>ใช้น้ำมันน้อย</li>
                            <li>เพิ่มเครื่องปรุงสมุนไพร</li>
                            <li>หลีกเลี่ยงเกลือมากเกินไป</li>
                        </ul>
                    </div>

                    <div class="tip-card">
                        <h3>🛒 การเลือกวัตถุดิบ</h3>
                        <ul>
                            <li>เลือกเนื้อสัตว์ที่ไม่มีไขมัน</li>
                            <li>เลือกผัก ผลไม้ สดใหม่</li>
                            <li>เลือกธัญพืชเต็มเมล็ด</li>
                            <li>หลีกเลี่ยงอาหารแปรรูป</li>
                        </ul>
                    </div>

                    <div class="tip-card">
                        <h3>⏰ เวลาการรับประทาน</h3>
                        <ul>
                            <li>ทานอาหารเช้าภายใน 2 ชั่วโมง</li>
                            <li>ทานอาหารทั้ง 3 มื้อ</li>
                            <li>อาหารว่างระหว่างมื้อ</li>
                            <li>ทานอาหารเย็นก่อนนอน 3 ชั่วโมง</li>
                        </ul>
                    </div>

                    <div class="tip-card">
                        <h3>💧 การดื่มน้ำ</h3>
                        <ul>
                            <li>ดื่มน้ำ 8-10 แก้ว/วัน</li>
                            <li>ดื่มน้ำเมื่อตื่นนอน</li>
                            <li>ดื่มน้ำก่อนรับประทาน</li>
                            <li>หลีกเลี่ยงเครื่องดื่มหวาน</li>
                        </ul>
                    </div>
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
            <p>Copyright © 2015 CalDee.com, All Rights Reserved.</p>
            <p>Developed by Triam Enterprise Co.,Ltd AND Resolute Management Services CO.,LTD.</p>
        </div>
    </footer>

    <script src="script.js"></script>
    <script src="menu.js"></script>
    <script src="script.js"></script>

</body>
</html>
