INSERT INTO usuario (nombre, nombre_usuario, email, password_hash, rol)
VALUES
    ('Administrador', 'admin', 'admin@peliculas.local', '$2a$10$rsEtugJogqSeFaBRQ0PJCuljH9Wft2KChB/GhB/nfmq6pYNnam71W', 'ADMIN'),
    ('Usuario Demo', 'user1', 'user1@email.com', '$2a$10$H3wMDnfQCagiiNtZ8WihQOnszbv/xG9be/AvRmLZ.qedueErLvCLC', 'USUARIO')
    ON CONFLICT (nombre_usuario) DO NOTHING;