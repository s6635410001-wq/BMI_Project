<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CalDee - คำนวณแคลอรี่และวางแผนอาหาร</title>
    <link rel="stylesheet" href="styles.css">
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

                <div class="fab-menu" id="fabMenu">
                <ul class="nav-menu">
                    <li><a href="index.php" class="active">หน้าหลัก</a></li>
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

<!-- <button id="menuBtn" class="menu-toggle active" onclick="toggleMenu()">
    <span class="icon"></span>
</button> -->

<button id="menuBtn" class="menu-toggle" onclick="toggleMenu()">
    ☰
</button>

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

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-slider-images">
            <img src="https://www.coppellyummythai.com/wp-content/uploads/2023/05/COPPELL_-Cover-1.jpg" class="slide active">
            <img src="https://wallpapers.com/images/hd/fruits-and-vegetables-1920-x-1080-background-nrrbrp2aojrdahvg.jpg" class="slide">
            <img src="https://img.freepik.com/premium-photo/pile-different-fruits-including-kiwi-kiwi-kiwi_1316263-213346.jpg?w=2000" class="slide">
        </div>
        <div class="hero-slider">
            <button class="slider-btn prev">❮</button>
            <button class="slider-btn next">❯</button>
        </div>
    </section>

    <!-- Free Calculator Section -->
    <section class="calculator-section">
        <h2>คำนวณแคลอรี่ ฟรี</h2>
        <div class="calculator-grid">
            <div class="calculator-card">
                <img src="https://media.istockphoto.com/id/912134330/photo/homemade-mexican-chicken-burrito-bowl-with-rice-beans-corn-tomato-avocado-spinach-taco-salad.jpg?s=170667a&w=0&k=20&c=4QqkE6WcDcQioz11cGDgEo65ZSiJKkReYSCEU-_XNMA=" alt="สร้างอาหาร">
                <h3>สร้างอาหาร</h3>
                <p>สนุกกับการสร้างข้อมูลโภชนาการ เพื่อวางแผนการกินของคุณ</p>
                <a href="create-food.php" class="btn-start">START NOW</a>
            </div>
            <div class="calculator-card">
                <img src="https://cdn.shopify.com/s/files/1/0026/3389/1909/files/What_are_calories.jpg?v=1683007218" alt="คำนวณแคลอรี่">
                <h3>คำนวณแคลอรี่</h3>
                <p>คำนวณปริมาณพลังงาน และ สารอาหารที่ต้องการต่อวัน</p>
                <a href="calculator.php" class="btn-start">START NOW</a>
            </div>
            <div class="calculator-card">
                <img src="https://www.sgethai.com/wp-content/uploads/2021/07/240126-content-five-food-groups.webp" alt="ข้อมูลโภชนาการ">
                <h3>ข้อมูลโภชนาการ</h3>
                <p>ฐานข้อมูลโภชนาการ ข้อมูลแคลอรี่ ให้คุณได้สนุกกับการวางแผนการกิน</p>
                <a href="nutrition.php" class="btn-start">START NOW</a>
            </div>
        </div>
    </section>

    <!-- Popular Items -->
    <div class="carousel-container">
        <button class="carousel-btn prev">❮</button>
        <div class="items-wrapper">
            <div class="items-grid">
                <div class="item-card">
                    <span class="category-badge">อาหาร</span>
                    <h4>ฟักทอง</h4>
                    <p>พลังงานทั้งหมด 26 กิโลแคลอรี่</p>
                </div>
                <div class="item-card">
                    <span class="category-badge">อาหาร</span>
                    <h4>ปลา,แซลมอน</h4>
                    <p>พลังงานทั้งหมด 136 กิโลแคลอรี่</p>
                </div>
                <div class="item-card">
                    <span class="category-badge">เครื่องดื่ม</span>
                    <h4>กาแฟ, 3 in 1, มอคโคนา</h4>
                    <p>พลังงานทั้งหมด 82 กิโลแคลอรี่</p>
                </div>
                <div class="item-card">
                    <span class="category-badge">เครื่องดื่ม</span>
                    <h4>เวย์, โปรตีน, Cellucor</h4>
                    <p>พลังงานทั้งหมด 125 กิโลแคลอรี่</p>
                </div>
                <div class="item-card">
                    <span class="category-badge">วัตถุดิบ</span>
                    <h4>ปลา, ปลาแซลมอน, ท้องปลา</h4>
                    <p>พลังงานทั้งหมด 224 กิโลแคลอรี่</p>
                </div>
                <div class="item-card">
                    <span class="category-badge">วัตถุดิบ</span>
                    <h4>ปลา, ปลาแซลมอน, รมควัน</h4>
                    <p>พลังงานทั้งหมด 117 กิโลแคลอรี่</p>
                </div>
            </div>
        </div>
        <button class="carousel-btn next">❯</button>
    </div>
    <!-- </section> -->

    <!-- LINE Section -->
    <section class="line-section">
        <h2>คำนวณแคลอรี่ง่ายขึ้น ได้แล้ววันนี้</h2>
        <p>เพียง Press @CalDee ด้านล่างเพื่อคํานวณได้เลย</p>
        <a href="calculator.php" class="btn-line">@CalDee</a>
    </section>

    <!-- Latest Articles -->
    <section class="articles-section">
        <!-- <h2>บทความล่าสุด <span class="view-all">ทั้งหมด</span></h2> -->
        <h2>บทความล่าสุด <a href="blog.php" class="view-all">ทั้งหมด</a></h2>
        <div class="articles-grid">
            <article class="article-card">
                <img src="https://via.placeholder.com/300x200" alt="บทความ">
                <h3>เคล็ดลับห่นสวย 2:1:1</h3>
                <p>อาหารลดน้ำหนักมีหลายรูปแบบ ไม่ว่าจะเป็นการกินแบบ IF หรือการกินแบบ 2 : 1 : 1...</p>
                <a href="#" class="btn-read-more">อ่านเพิ่มเติม</a>
            </article>
            <article class="article-card">
                <img src="https://via.placeholder.com/300x200" alt="บทความ">
                <h3>โยเกิร์ตแต่ละแบบ ต่างกันยังไง?</h3>
                <p>ต่างทั้งเนื้อ รสชาติ และ… แคลอรี่!</p>
                <a href="#" class="btn-read-more">อ่านเพิ่มเติม</a>
            </article>
            <article class="article-card">
                <img src="https://via.placeholder.com/300x200" alt="บทความ">
                <h3>วิธีเลิกกินหวาน ทำง่ายๆ ไม่ฝืนตัวเอง</h3>
                <p>สำหรับใครที่ติดกินหวานจนเป็นนิสัยก็อย่ากังวลไป วันนี้ calforlife มี 8 วิธี...</p>
                <a href="#" class="btn-read-more">อ่านเพิ่มเติม</a>
            </article>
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
</body>
</html>
