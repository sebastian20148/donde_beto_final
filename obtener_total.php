<?php

header("Content-Type: application/json");

require 'conexion.php';

$sql = "
SELECT SUM(total) AS total
FROM venta
";

$resultado = $conexion->query($sql);

$fila = $resultado->fetch_assoc();

echo json_encode($fila);

?>