<?php

header("Content-Type: application/json");

require 'conexion.php';

$datos = json_decode(file_get_contents("php://input"), true);

$nombre = $datos["nombre"] ?? "";
$precio = $datos["precio"] ?? 0;
$stock = $datos["stock"] ?? 0;

$sql = "INSERT INTO producto
(nombre, categoria, precio, stock_actual, stock_minimo)
VALUES (?, 'General', ?, ?, 5)";

$stmt = $conexion->prepare($sql);

$stmt->bind_param(
    "sdi",
    $nombre,
    $precio,
    $stock
);

if ($stmt->execute()) {

    echo json_encode([
        "success" => true,
        "mensaje" => "Producto agregado"
    ]);

} else {

    echo json_encode([
        "success" => false,
        "mensaje" => "Error al agregar"
    ]);

}
?>