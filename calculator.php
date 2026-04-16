<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>คำนวณแคลอรี่ - CalDee</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="calculator.css">
</head>
<body>
    <!-- Header & Navigation -->
    <header class="header">
        <nav class="navbar">
            <div class="nav-container">
                <div class="logo">
                    <img src="img1.jpg" alt="caldee">
                    <span>CalDee</span>
                </div>
                <div class="auth-buttons">
                    <a href="login.php" class="btn-login">เข้าสู่ระบบ</a>
                    <a href="register.php" class="btn-register">สมัครสมาชิก</a>
                </div>
                <ul class="nav-menu">
                    <li><a href="index.php">หน้าหลัก</a></li>
                    <li><a href="calculator.php" class="active">คำนวณแคลอรี่</a></li>
                    <li><a href="create-food.php">สร้างอาหาร</a></li>
                    <li><a href="blog.php">บทความ</a></li>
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


    <!-- Calculator Section -->
    <section class="calculator-main">
        <div class="calculator-container">
            <h1>คำนวณแคลอรี่และสุขภาพของคุณ</h1>
            <p class="subtitle">กรอกข้อมูลส่วนตัวของคุณเพื่อได้รับคำแนะนำด้านโภชนาการที่เหมาะสม</p>

            <!-- Input Form -->
            <div class="calculator-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="birthYear">ปีเกิด</label>
                        <select id="birthYear" required>
                            <option value="">-- เลือกปี --</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="birthMonth">เดือนเกิด</label>
                        <select id="birthMonth" required>
                            <option value="">-- เลือกเดือน --</option>
                            <option value="1">มกราคม</option>
                            <option value="2">กุมภาพันธ์</option>
                            <option value="3">มีนาคม</option>
                            <option value="4">เมษายน</option>
                            <option value="5">พฤษภาคม</option>
                            <option value="6">มิถุนายน</option>
                            <option value="7">กรกฎาคม</option>
                            <option value="8">สิงหาคม</option>
                            <option value="9">กันยายน</option>
                            <option value="10">ตุลาคม</option>
                            <option value="11">พฤศจิกายน</option>
                            <option value="12">ธันวาคม</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="birthDay">วันเกิด</label>
                        <select id="birthDay" required>
                            <option value="">-- เลือกวัน --</option>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="age">อายุ (ปี) - คำนวณอัตโนมัติ</label>
                        <input type="number" id="age" min="1" max="150" placeholder="คำนวณจากวันเกิด" readonly>
                    </div>
                    <div class="form-group">
                        <label for="gender">เพศ</label>
                        <select id="gender" required>
                            <option value="">-- เลือกเพศ --</option>
                            <option value="male">ชาย</option>
                            <option value="female">หญิง</option>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="height">ส่วนสูง (ซม.)</label>
                        <input type="number" id="height" min="50" max="250" placeholder="เช่น 170" required>
                    </div>
                    <div class="form-group">
                        <label for="weight">น้ำหนัก (กก.)</label>
                        <input type="number" id="weight" min="20" max="300" step="0.1" placeholder="เช่น 70" required>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="activity">ระดับกิจกรรม</label>
                        <select id="activity" required>
                            <option value="">-- เลือกระดับกิจกรรม --</option>
                            <option value="sedentary">นั่งทำงานส่วนใหญ่ (1.2)</option>
                            <option value="light">ออกกำลังเบา ๆ 1-3 วัน/สัปดาห์ (1.375)</option>
                            <option value="moderate">ออกกำลังปานกลาง 3-5 วัน/สัปดาห์ (1.55)</option>
                            <option value="active">ออกกำลังหนัก 6-7 วัน/สัปดาห์ (1.725)</option>
                            <option value="veryactive">ออกกำลังหนักมาก/ทำงานหนัก (1.9)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="goal">เป้าหมาย</label>
                        <select id="goal" required>
                            <option value="">-- เลือกเป้าหมาย --</option>
                            <option value="lose">ลดน้ำหนัก</option>
                            <option value="maintain">รักษาน้ำหนัก</option>
                            <option value="gain">เพิ่มน้ำหนัก</option>
                        </select>
                    </div>
                </div>

                <button type="button" class="btn-calculate" onclick="calculateHealth()">คำนวณ</button>
            </div>

            <!-- Results Section -->
            <div id="resultsSection" class="results-section" style="display: none;">
                <div class="results-grid">
                    <!-- BMI Result -->
                    <div class="result-card">
                        <h3>BMI (ดัชนีมวลกาย)</h3>
                        <div class="result-value" id="bmiValue">--</div>
                        <p id="bmiStatus" class="result-status">--</p>
                        <div class="bmi-info">
                            <p><strong>BMI < 18.5:</strong> น้ำหนักน้อย</p>
                            <p><strong>BMI 18.5 - 24.9:</strong> น้ำหนักปกติ</p>
                            <p><strong>BMI 25 - 29.9:</strong> น้ำหนักเกิน</p>
                            <p><strong>BMI ≥ 30:</strong> อ้วน</p>
                        </div>
                    </div>

                    <!-- BMR Result -->
                    <div class="result-card">
                        <h3>BMR (อัตราการเผาผลาญพื้นฐาน)</h3>
                        <div class="result-value" id="bmrValue">--</div>
                        <p class="result-unit">แคลอรี่/วัน</p>
                        <div class="bmr-info">
                            <p>นี่คือจำนวนแคลอรี่ที่ร่างกายของคุณใช้ในแต่ละวันเพื่อทำกิจกรรมพื้นฐาน</p>
                        </div>
                    </div>

                    <!-- TDEE Result -->
                    <div class="result-card">
                        <h3>TDEE (พลังงานที่ใช้ทั้งวัน)</h3>
                        <div class="result-value" id="tdeeValue">--</div>
                        <p class="result-unit">แคลอรี่/วัน</p>
                        <div class="tdee-info">
                            <p>จำนวนแคลอรี่ทั้งหมดที่คุณควรบริโภคในแต่ละวัน</p>
                        </div>
                    </div>

                    <!-- Daily Calorie Goal -->
                    <div class="result-card">
                        <h3>เป้าหมายแคลอรี่ประจำวัน</h3>
                        <div class="result-value" id="dailyGoalValue">--</div>
                        <p class="result-unit">แคลอรี่/วัน</p>
                        <div id="goalInfo" class="goal-info"></div>
                    </div>
                </div>

                <!-- Nutrition Recommendations -->
                <div class="nutrition-section">
                    <h2>แนะนำสารอาหารที่ควรบริโภค</h2>
                    <div class="nutrition-grid">
                        <div class="nutrition-card">
                            <h4>โปรตีน</h4>
                            <div class="nutrition-value" id="proteinValue">--</div>
                            <p class="nutrition-unit">กรัม/วัน</p>
                            <p class="nutrition-info">ช่วยสร้างและซ่อมแซมกล้ามเนื้อ</p>
                        </div>
                        <div class="nutrition-card">
                            <h4>คาร์โบไฮเดรต</h4>
                            <div class="nutrition-value" id="carbsValue">--</div>
                            <p class="nutrition-unit">กรัม/วัน</p>
                            <p class="nutrition-info">แหล่งพลังงานหลักของร่างกาย</p>
                        </div>
                        <div class="nutrition-card">
                            <h4>ไขมัน</h4>
                            <div class="nutrition-value" id="fatValue">--</div>
                            <p class="nutrition-unit">กรัม/วัน</p>
                            <p class="nutrition-info">ช่วยดูดซึมวิตามินและสร้างฮอร์โมน</p>
                        </div>
                    </div>
                </div>

                <!-- Deficiency Analysis -->
                <div class="deficiency-section">
                    <h2>สารอาหารที่อาจขาด</h2>
                    <div id="deficiencyList" class="deficiency-list"></div>
                </div>

                <!-- History & Charts Section -->
                <div class="history-section">
                    <h2>📊 ประวัติการเปลี่ยนแปลงของร่างกาย</h2>
                    
                    <div class="history-controls">
                        <button id="clearHistoryBtn" class="btn-clear-history">ล้างประวัติ</button>
                        <button id="exportHistoryBtn" class="btn-export-history">ดาวน์โหลดข้อมูล</button>
                    </div>

                    <div class="charts-container">
                        <div class="chart-wrapper full-width">
                            <h3>📈 ทิศทางการเปลี่ยนแปลงของร่างกาย</h3>
                            <canvas id="overallChart"></canvas>
                            <div id="healthSummary" class="health-summary"></div>
                        </div>
                    </div>

                    <div class="history-table">
                        <h3>ประวัติการคำนวณ</h3>
                        <table id="historyTable">
                            <thead>
                                <tr>
                                    <th>วันที่</th>
                                    <th>น้ำหนัก (กก.)</th>
                                    <th>BMI</th>
                                    <th>BMR</th>
                                    <th>TDEE</th>
                                    <th>เป้าหมาย</th>
                                </tr>
                            </thead>
                            <tbody id="historyTableBody">
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Menu Recommendations -->
                <div class="menu-section">
                    <h2>แนะนำเมนูอาหารประจำวัน</h2>
                    
                    <div class="menu-meal">
                        <h3>🌅 อาหารเช้า (ประมาณ 25% ของแคลอรี่)</h3>
                        <div id="breakfastMenu" class="menu-items"></div>
                    </div>

                    <div class="menu-meal">
                        <h3>🥗 อาหารกลางวัน (ประมาณ 35% ของแคลอรี่)</h3>
                        <div id="lunchMenu" class="menu-items"></div>
                    </div>

                    <div class="menu-meal">
                        <h3>🍽️ อาหารเย็น (ประมาณ 30% ของแคลอรี่)</h3>
                        <div id="dinnerMenu" class="menu-items"></div>
                    </div>

                    <div class="menu-meal">
                        <h3>🍎 อาหารว่าง (ประมาณ 10% ของแคลอรี่)</h3>
                        <div id="snackMenu" class="menu-items"></div>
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
                <p>19/1 ถ.เพชรเกษม</p>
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

    <script src="https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js"></script>
    <script src="calculator.js"></script>
    <script src="script.js"></script>
</body>
</html>