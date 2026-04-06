<?php
session_start();

// ป้องกันคนที่ไม่ใช่ admin
if(!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    header('Location:../login.php');
    exit();
}
?>

<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Admin CalDee</title>
    <link rel="stylesheet" href="../styles.css">
</head>
<body>
    <!-- Header & Navigation -->
    <header class="header">
        <nav class="navbar">
            <div class="nav-container">
                <div class="logo">
                    <img src="../img1.jpg" alt="CalDee">
                    <span>CalDee</span>
                </div>

                <ul class="nav-menu">
                    <!-- กลับไปหน้า user -->
                    <li><a href="index.php">หน้าหลัก</a></li>
                </ul>

            </div>
        </nav>
    </header>

    <!-- Dashboard Content -->
    <div style="padding: 20px;">
        <h1>Admin Dashboard</h1>

        <p>ยินดีต้อนรับ: <?php echo $_SESSION['name']; ?></p>

        <hr>

        <h3>เมนูจัดการระบบ</h3>
        <ul>
            <li><a href="#">จัดการอาหาร</a></li>
            <li><a href="#">จัดการผู้ใช้</a></li>
        </ul>

        <br>

        <!-- Logout -->
         <a href="../logout.php" class="btn-logout">ออกจากระบบ</a>

    </div>

</body>
</html>
            
