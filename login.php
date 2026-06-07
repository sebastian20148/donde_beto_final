<?php

header("Content-Type: application/json");

require 'conexion.php';

$datos = json_decode(file_get_contents("php://input"), true);

$usuario = $datos["usuario"] ?? "";
$contrasena = $datos["contrasena"] ?? "";

$sql = "SELECT * FROM empleado WHERE usuario = ? AND password = ?";

$stmt = $conexion->prepare($sql);

$stmt->bind_param("ss", $usuario, $contrasena);

$stmt->execute();

$resultado = $stmt->get_result();

if ($resultado->num_rows > 0) {

    echo json_encode([
        "success" => true,
        "mensaje" => "Login correcto"
    ]);

} else {

    echo json_encode([
        "success" => false,
        "mensaje" => "Usuario o contraseña incorrectos"
    ]);

}

?>