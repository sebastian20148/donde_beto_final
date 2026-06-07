DROP DATABASE IF EXISTS donde_beto;
CREATE DATABASE donde_beto;
USE donde_beto;

-- 1. EQUIPO
CREATE TABLE equipo (
    id_equipo     INT AUTO_INCREMENT PRIMARY KEY,
    nombre        VARCHAR(100) NOT NULL,
    codigo_acceso VARCHAR(10) UNIQUE NOT NULL,
    estado        ENUM('activo', 'inactivo') DEFAULT 'activo'
);

-- 2. JUGADOR
CREATE TABLE jugador (
    id_jugador INT AUTO_INCREMENT PRIMARY KEY,
    nombre     VARCHAR(100) NOT NULL,
    apodo      VARCHAR(50),
    telefono   VARCHAR(20),
    correo     VARCHAR(100)
);

-- 3. EQUIPO_JUGADOR (muchos-a-muchos)
CREATE TABLE equipo_jugador (
    id_equipo  INT NOT NULL,
    id_jugador INT NOT NULL,
    PRIMARY KEY (id_equipo, id_jugador),
    FOREIGN KEY (id_equipo) REFERENCES equipo(id_equipo),
    FOREIGN KEY (id_jugador) REFERENCES jugador(id_jugador)
);

-- 4. EMPLEADO
CREATE TABLE empleado (
    id_empleado INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    cargo       VARCHAR(50),
    usuario     VARCHAR(50) UNIQUE NOT NULL,
    password    VARCHAR(255) NOT NULL
);

-- 5. PRODUCTO (inventario)
CREATE TABLE producto (
    id_producto  INT AUTO_INCREMENT PRIMARY KEY,
    nombre       VARCHAR(100) NOT NULL,
    categoria    VARCHAR(50),
    precio       DECIMAL(10,2) NOT NULL,
    stock_actual INT NOT NULL DEFAULT 0,
    stock_minimo INT NOT NULL DEFAULT 5
);

-- 6. RESERVA
CREATE TABLE reserva (
    id_reserva   INT AUTO_INCREMENT PRIMARY KEY,
    id_equipo    INT NOT NULL,
    fecha_hora   DATETIME NOT NULL,
    cancha       VARCHAR(50),
    duracion_horas INT NOT NULL,
    FOREIGN KEY (id_equipo) REFERENCES equipo(id_equipo)
);

-- 7. VENTA
CREATE TABLE venta (
    id_venta     INT AUTO_INCREMENT PRIMARY KEY,
    id_reserva   INT NOT NULL,
    id_equipo    INT NOT NULL,
    id_jugador   INT,
    fecha        DATETIME DEFAULT CURRENT_TIMESTAMP,
    total        DECIMAL(10,2) DEFAULT 0,
    estado_pago  ENUM('pendiente', 'pagado', 'parcial') DEFAULT 'pendiente',
    id_empleado  INT,
    FOREIGN KEY (id_reserva) REFERENCES reserva(id_reserva),
    FOREIGN KEY (id_equipo) REFERENCES equipo(id_equipo),
    FOREIGN KEY (id_jugador) REFERENCES jugador(id_jugador),
    FOREIGN KEY (id_empleado) REFERENCES empleado(id_empleado)
);

-- 8. DETALLE_VENTA
CREATE TABLE detalle_venta (
    id_detalle      INT AUTO_INCREMENT PRIMARY KEY,
    id_venta        INT NOT NULL,
    id_producto     INT NOT NULL,
    cantidad        INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal        DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (id_venta) REFERENCES venta(id_venta),
    FOREIGN KEY (id_producto) REFERENCES producto(id_producto)
);

-- 9. PAGO
CREATE TABLE pago (
    id_pago          INT AUTO_INCREMENT PRIMARY KEY,
    id_venta         INT NOT NULL,
    monto            DECIMAL(10,2) NOT NULL,
    metodo_pago      VARCHAR(50),
    estado           ENUM('exitoso', 'fallido') DEFAULT 'exitoso',
    codigo_autorizacion VARCHAR(100),
    fecha_pago       DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_venta) REFERENCES venta(id_venta)
);

-- 10. HISTORIAL_INVENTARIO (para reportes y alertas)
CREATE TABLE historial_inventario (
    id_historial     INT AUTO_INCREMENT PRIMARY KEY,
    id_producto      INT NOT NULL,
    movimiento_tipo  VARCHAR(50), -- 'venta', 'reposicion', 'ajuste'
    cantidad_anterior INT NOT NULL,
    cantidad_nueva   INT NOT NULL,
    id_empleado      INT,
    fecha            DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_producto) REFERENCES producto(id_producto),
    FOREIGN KEY (id_empleado) REFERENCES empleado(id_empleado)
);

INSERT INTO equipo (nombre, codigo_acceso, estado) VALUES
('Los Tigres', 'TIG001', 'activo'),
('Los Halcones', 'HAL002', 'activo');


INSERT INTO jugador (nombre, apodo, telefono, correo) VALUES
('Sebastian Clavijo', 'Seba', '3001112233', 'seba@mail.com'),
('Andres Lopez', 'Andy', '3014445566', 'andres@mail.com');


INSERT INTO equipo_jugador (id_equipo, id_jugador) VALUES
(1, 1),  -- Sebastian en Los Tigres
(1, 2);  -- Andres en Los Tigres

INSERT INTO empleado (nombre, cargo, usuario, password) VALUES
('Myrian Clavijo', 'Administrador', 'admin', 'admin123'),
('Carlos Perez', 'Encargado', 'carlos', 'pass456');


INSERT INTO producto (nombre, categoria, precio, stock_actual, stock_minimo) VALUES
('Cerveza Aguila', 'Bebida', 5000, 30, 5),
('Gatorade Azul', 'Bebida', 4500, 20, 5);


INSERT INTO reserva (id_equipo, fecha_hora, cancha, duracion_horas) VALUES
(1, '2026-03-14 19:00:00', 'Cancha A', 2),
(2, '2026-03-15 20:00:00', 'Cancha B', 1);


INSERT INTO venta (id_reserva, id_equipo, id_jugador, total, estado_pago, id_empleado) VALUES
(1, 1, 1, 19000, 'pendiente', 2),
(1, 1, NULL, 9000, 'pendiente', 2);


INSERT INTO detalle_venta (id_venta, id_producto, cantidad, precio_unitario, subtotal) VALUES
(1, 1, 2, 5000, 10000),  -- 2 Cervezas
(1, 2, 2, 4500, 9000);   -- 2 Gatorade


INSERT INTO pago (id_venta, monto, metodo_pago, estado, codigo_autorizacion) VALUES
(1, 10000, 'Efectivo', 'exitoso', 'EF-001'),
(1, 9000, 'Tarjeta', 'exitoso', 'TRX-123');


INSERT INTO historial_inventario
(id_producto, movimiento_tipo, cantidad_anterior, cantidad_nueva, id_empleado) VALUES
(1, 'venta', 30, 28, 2),
(2, 'venta', 20, 18, 2);

SELECT * FROM reserva;


USE donde_beto;
SELECT * FROM venta;