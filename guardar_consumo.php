<?php

header("Content-Type: application/json");

require 'conexion.php';

$datos = json_decode(file_get_contents("php://input"), true);

$productos = $datos["productos"] ?? [];

if (count($productos) == 0) {

    echo json_encode([
        "success" => false,
        "mensaje" => "No hay productos"
    ]);

    exit;
}

$total = 0;

foreach ($productos as $producto) {

    $total += $producto["cantidad"] * $producto["precio"];
}

$sqlVenta = "INSERT INTO venta
(id_reserva, id_equipo, total, estado_pago, id_empleado)
VALUES (1, 1, ?, 'pendiente', 1)";

$stmtVenta = $conexion->prepare($sqlVenta);

$stmtVenta->bind_param("d", $total);

$stmtVenta->execute();

$idVenta = $conexion->insert_id;

foreach ($productos as $producto) {

    $subtotal =
        $producto["cantidad"] *
        $producto["precio"];

    $sqlDetalle = "INSERT INTO detalle_venta
    (id_venta, id_producto, cantidad,
    precio_unitario, subtotal)
    VALUES (?, ?, ?, ?, ?)";

    $stmtDetalle =
    $conexion->prepare($sqlDetalle);

    $stmtDetalle->bind_param(
        "iiidd",
        $idVenta,
        $producto["id"],
        $producto["cantidad"],
        $producto["precio"],
        $subtotal
    );

    $stmtDetalle->execute();

    $sqlStock = "
    UPDATE producto
    SET stock_actual =
    stock_actual - ?
    WHERE id_producto = ?";

    $stmtStock =
    $conexion->prepare($sqlStock);

    $stmtStock->bind_param(
        "ii",
        $producto["cantidad"],
        $producto["id"]
    );

    $stmtStock->execute();
}

echo json_encode([
    "success" => true,
    "mensaje" => "Consumo guardado"
]);