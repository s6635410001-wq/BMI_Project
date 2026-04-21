<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>สร้างอาหาร - CalDee</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="create-food.css">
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
                    <li><a href="create-food.php" class="active">สร้างอาหาร</a></li>
                    <li><a href="blog.php">บทความ</a></li>
                    <li><a href="nutrition.php">ข้อมูลโภชนาการ</a></li>
                    <li><a href="menu.php">เมนูอาหาร</a></li>
                    <li><a href="contact.php">ติดต่อเรา</a></li>
                </ul>
            </div>        
        </nav>
    </header>
    

<!-- 🔥 เมนูมือถือ -->
<div class="mobile-menu" id="mobileMenu" onclick="closeMobileMenu(event)">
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

    <!-- Create Food Section -->
    <section class="create-food-section">
        <div class="create-food-container">
            <h1>สร้างอาหารของคุณ</h1>
            <p class="subtitle">บันทึกอาหารที่คุณรับประทานและติดตามสารอาหาร</p>

            <div class="create-food-content">
                <!-- Form Section -->
                <div class="form-section">
                    <h2>เพิ่มอาหารใหม่</h2>
                    <form id="createFoodForm" onsubmit="addFoodItem(event)">
                        <div class="form-group">
                            <label for="foodName">ชื่ออาหาร *</label>
                            <input type="text" id="foodName" placeholder="เช่น ไก่ต้มสมุนไพร" required>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="servingSize">ปริมาณ (กรัม) *</label>
                                <input type="number" id="servingSize" placeholder="100" min="1" required>
                            </div>
                            <div class="form-group">
                                <label for="calories">แคลอรี่ (kcal) *</label>
                                <input type="number" id="calories" placeholder="200" min="0" required>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="protein">โปรตีน (g) *</label>
                                <input type="number" id="protein" placeholder="25" min="0" step="0.1" required>
                            </div>
                            <div class="form-group">
                                <label for="carbs">คาร์โบไฮเดรต (g) *</label>
                                <input type="number" id="carbs" placeholder="20" min="0" step="0.1" required>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="fat">ไขมัน (g) *</label>
                                <input type="number" id="fat" placeholder="8" min="0" step="0.1" required>
                            </div>
                            <div class="form-group">
                                <label for="fiber">ใยอาหาร (g)</label>
                                <input type="number" id="fiber" placeholder="2" min="0" step="0.1">
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="category">หมวดหมู่ *</label>
                                <select id="category" required>
                                    <option value="">-- เลือกหมวดหมู่ --</option>
                                    <option value="breakfast">อาหารเช้า</option>
                                    <option value="lunch">อาหารกลางวัน</option>
                                    <option value="dinner">อาหารเย็น</option>
                                    <option value="snack">อาหารว่าง</option>
                                    <option value="drink">เครื่องดื่ม</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="mealDate">วันที่ *</label>
                                <input type="date" id="mealDate" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="notes">หมายเหตุ</label>
                            <textarea id="notes" placeholder="เช่น ทำจากวัตถุดิบ..." rows="3"></textarea>
                        </div>

                        <!-- <button type="submit" class="btn-submit" onclick="addFoodItem(event) ">บันทึกอาหาร</button> -->
                         <button type="submit" class="btn-submit">บันทึกอาหาร</button>
                    </form>
                </div>

                <!-- Food List Section -->
                 
                <div class="food-list-section">
                    <h2>อาหารที่บันทึก</h2>
                    
                    <div class="food-filters">
                        <input type="text" id="searchFood" placeholder="ค้นหาอาหาร..." class="search-box">
                        <select id="filterCategory" class="filter-select">
                            <option value="">ทั้งหมด</option>
                            <option value="breakfast">อาหารเช้า</option>
                            <option value="lunch">อาหารกลางวัน</option>
                            <option value="dinner">อาหารเย็น</option>
                            <option value="snack">อาหารว่าง</option>
                            <option value="drink">เครื่องดื่ม</option>
                        </select>
                    </div>

                    <div class="food-list" id="foodList">
                        <!-- Food items will be added here -->
                    </div>

                    <div class="daily-summary">
                        <h3>สรุปประจำวัน</h3>
                        <div class="summary-grid">
                            <div class="summary-item">
                                <span class="label">รวมแคลอรี่</span>
                                <span class="value" id="totalCalories">0</span>
                                <span class="unit">kcal</span>
                            </div>
                            <div class="summary-item">
                                <span class="label">โปรตีน</span>
                                <span class="value" id="totalProtein">0</span>
                                <span class="unit">g</span>
                            </div>
                            <div class="summary-item">
                                <span class="label">คาร์บ</span>
                                <span class="value" id="totalCarbs">0</span>
                                <span class="unit">g</span>
                            </div>
                            <div class="summary-item">
                                <span class="label">ไขมัน</span>
                                <span class="value" id="totalFat">0</span>
                                <span class="unit">g</span>
                            </div>
                        </div>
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
    
<button id="menuBtn" class="menu-toggle" onclick="toggleMenu()">
    ☰
</button>

<div class="fab-menu" id="fabMenu">
    <a href="index.php">หน้าหลัก</a>
    <a href="calculator.php">คำนวณแคลอรี่</a>
    <a href="create-food.php">สร้างอาหาร</a>
    <a href="blog.php">บทความ</a>
    <a href="nutrition.php">ข้อมูลโภชนาการ</a>
    <a href="menu.php">เมนูอาหาร</a>
    <a href="contact.php">ติดต่อเรา</a>
</div>
</body>
</html>
