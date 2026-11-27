INSERT INTO usuario (nombre, nombre_usuario, email, password_hash, rol)
VALUES
    ('Administrador', 'admin', 'admin@peliculas.local', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5oaeqv5h5p6a6p4x9nQ9Y8x5v6u7W', 'ADMIN'),
    ('Usuario Demo', 'usuario', 'usuario@peliculas.local', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5oaeqv5h5p6a6p4x9nQ9Y8x5v6u7W', 'USUARIO')
    ON CONFLICT (nombre_usuario) DO NOTHING;