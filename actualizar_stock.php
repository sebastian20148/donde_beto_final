<?php

include "conexion.php";

$id = $_POST["id_producto"];
$stock = $_POST["stock"];

$sql = "UPDATE producto
        SET stock_actual = ?
        WHERE id_producto = ?";

$stmt = $conexion->prepare($sql);

$stmt->bind_param("ii", $stock, $id);

if($stmt->execute()){
    echo "ok";
}else{
    echo "error";
}

?>