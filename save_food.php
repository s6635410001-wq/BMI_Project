// รับข้อมูล JSON จาก frontend
// ใช้ prepared statement เพื่อป้องกัน SQL Injection
// ไม่ใช้ id เพราะให้ database สร้างอัตโนมัติ

<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include('connectdb.php');

// รับ JSON
$data = json_decode(file_get_contents('php://input'), true);

// รับค่า
$name = $data['name'];
// $servingSize = $data['servingSize'];
$calories = $data['calories'];
$protein = $data['protein'];
$carbs = $data['carbs'];
$fat = $data['fat'];
// $fiber = $data['fiber'];
$category = $data['category'];
// $date = $data['date'];
// $notes = $data['notes'];
// $createdAt = $data['createdAt'];

// ใช้ prepared statement
$stmt = $conn->prepare("
    INSERT INTO foods (
        name,  calories, protein, carbs, fat, category
    ) VALUES (?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "sddddd",
    $name,
    //$servingSize,
    $calories,
    $protein,
    $carbs,
    $fat,
    //$fiber,
    $category,
    //$date,
   //$notes,
    //$createdAt
);

if ($stmt->execute()) {
    echo "success";
} else {
    echo "error:".$stmt->error;
}

$stmt->close();
$conn->close();
