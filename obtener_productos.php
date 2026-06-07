<?php

header("Content-Type: application/json");

require 'conexion.php';

$sql = "SELECT * FROM producto";

$resultado = $conexion->query($sql);

$productos = [];

while($fila = $resultado->fetch_assoc()) {
    $productos[] = $fila;
}

echo json_encode($productos);

?>