<?php

header("Content-Type: application/json");

require 'conexion.php';

$sql = "
SELECT
    p.nombre,
    SUM(dv.cantidad) as cantidad,
    SUM(dv.subtotal) as subtotal
FROM detalle_venta dv
INNER JOIN producto p
ON dv.id_producto = p.id_producto
GROUP BY p.nombre
";

$resultado = $conexion->query($sql);

$productos = [];

while($fila = $resultado->fetch_assoc()) {
    $productos[] = $fila;
}

$totalGeneral = 0;

foreach($productos as $producto) {
    $totalGeneral += $producto["subtotal"];
}

echo json_encode([
    "total" => $totalGeneral,
    "productos" => $productos
]);

?>