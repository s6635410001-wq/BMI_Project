<?php
include 'connectdb.php';

$sql = "SELECT * FROM foods ORDER BY created_at DESC";
$result = $conn->query($sql);

$foods = [];

while ($row = $result->fetch_assoc()) {
    $foods[] = $row;
}

header('Content-Type: application/json');
echo json_encode($foods,JSON_UNESCAPED_UNICODE);

$conn->close();
?>