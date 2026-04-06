<?php
include 'connectdb.php';

$name = $_POST['name'];
$email = $_POST['email'];
$password = $_POST['password'];
$phone = $_POST['phone'];

// เข้ารหัส password
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// ใช้ prepared statement ป้องกัน SQL injection
$stmt = $conn->prepare("INSERT INTO users (full_name, email, password, phone) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $name, $email, $hashedPassword. $phone);

if ($stmt->execute()) {
    echo "สมัครสมาชิกสำเร็จ";
} else {
    echo "Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>