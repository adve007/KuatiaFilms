package com.peliculas.backend.dto;

import com.peliculas.backend.entity.EstadoRegistro;

import java.time.LocalDateTime;

public record RegistroPeliculaResponse(
        Long id,
        Long usuarioId,
        String nombreUsuario,
        Long peliculaId,
        String tituloPelicula,
        String generoPelicula,
        String directorPelicula,
        EstadoRegistro estado,
        Integer puntuacion,
        Boolean favorito,
        String resenha,
        LocalDateTime fechaActualizacion
) {
}