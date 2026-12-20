-- Script de la evaluación: tabla proveedores (base de datos empresa_eval)

-- Crear la tabla
CREATE TABLE proveedores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(80),
    ciudad VARCHAR(50),
    telefono VARCHAR(20)
);

-- Insertar dos proveedores
INSERT INTO proveedores (nombre, ciudad, telefono) VALUES
    ('Distribuidora Andina', 'Quito', '0991234567'),
    ('Comercial del Pacífico', 'Guayaquil', '0987654321');

-- Consultar los registros
SELECT * FROM proveedores;
