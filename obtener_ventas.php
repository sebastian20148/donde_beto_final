<?php

header("Content-Type: application/json");

require 'conexion.php';

$sql = "
SELECT
id_venta,
fecha,
total
FROM venta
ORDER BY id_venta DESC
";

$resultado = $conexion->query($sql);

$ventas = [];

while($fila = $resultado->fetch_assoc()) {

    $ventas[] = $fila;

}

echo json_encode($ventas);

?>