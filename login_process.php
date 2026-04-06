<?php
session_start();
include 'connectdb.php';

$email = $_POST['email'];
$password = $_POST['password'];

// ดึง user จาก email ก่อน
$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();

    // ตรวจสอบรหัสผ่าน
    if (password_verify($password, $user['password'])) {

    // เก็บข้อมูลผู้ใช้ใน session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['name'] = $user['full_name'];
        $_SESSION['role'] = $user['role'];

        // แยกadmin / user
        if ($user['role'] == 'admin') {
            header('Location: admin/dashboard.php');
        } else {
            header('Location: index.php');
        }
        exit();
        
    } else {
        echo "รหัสผ่านไม่ถูกต้อง";
    }

} else {
    echo "ไม่พบอีเมลนี้";
}

$stmt->close();
$conn->close();
?>