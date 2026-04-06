<?php
include 'connectdb.php';

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'];
$name = $data['name'];
$calories = $data['calories'];
$protein = $data['protein'];
$carbs = $data['carbs'];
$fat = $data['fat'];
$category = $data['category'];

$sql = "UPDATE foods SET 
    name='$name',
    calories='$calories',
    protein='$protein',
    carbs='$carbs',
    fat='$fat',
    category='$category'
    WHERE id='$id'";

if ($conn->query($sql) === TRUE) {
    echo "success";
} else {
    echo "error";
}

$conn->close();
?>