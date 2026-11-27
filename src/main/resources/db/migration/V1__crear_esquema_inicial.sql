CREATE TABLE usuario (
                         id BIGSERIAL PRIMARY KEY,
                         nombre VARCHAR(120) NOT NULL,
                         nombre_usuario VARCHAR(80) NOT NULL UNIQUE,
                         email VARCHAR(150) NOT NULL UNIQUE,
                         password_hash VARCHAR(255) NOT NULL,
                         rol VARCHAR(30) NOT NULL
);

CREATE TABLE pelicula (
                          id BIGSERIAL PRIMARY KEY,
                          codigo_externo VARCHAR(50) UNIQUE,
                          titulo VARCHAR(200) NOT NULL,
                          director VARCHAR(150) NOT NULL,
                          genero VARCHAR(100) NOT NULL,
                          duracion_min INTEGER NOT NULL CHECK (duracion_min > 0),
                          anho INTEGER NOT NULL CHECK (anho >= 1888)
);

CREATE TABLE registro_pelicula (
                                   id BIGSERIAL PRIMARY KEY,
                                   usuario_id BIGINT NOT NULL,
                                   pelicula_id BIGINT NOT NULL,
                                   estado VARCHAR(20) NOT NULL CHECK (estado IN ('PENDIENTE', 'VISTA')),
                                   puntuacion INTEGER CHECK (puntuacion BETWEEN 1 AND 5),
                                   favorito BOOLEAN NOT NULL DEFAULT FALSE,
                                   resenha VARCHAR(400),
                                   fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

                                   CONSTRAINT fk_registro_usuario
                                       FOREIGN KEY (usuario_id) REFERENCES usuario (id) ON DELETE CASCADE,
                                   CONSTRAINT fk_registro_pelicula
                                       FOREIGN KEY (pelicula_id) REFERENCES pelicula (id) ON DELETE CASCADE,
                                   CONSTRAINT uk_usuario_pelicula
                                       UNIQUE (usuario_id, pelicula_id)
);