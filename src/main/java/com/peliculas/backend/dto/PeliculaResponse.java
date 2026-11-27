package com.peliculas.backend.dto;

public record PeliculaResponse(
        Long id,
        String codigoExterno,
        String titulo,
        String director,
        String genero,
        Integer duracionMin,
        Integer anho
) {
}