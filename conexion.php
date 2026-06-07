<?php

$conexion = new mysqli(
    "localhost",
    "root",
    "Maxi201.",
    "donde_beto"
);

if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

?>