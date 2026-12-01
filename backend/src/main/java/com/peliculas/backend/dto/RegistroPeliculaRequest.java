package com.peliculas.backend.dto;

import com.peliculas.backend.entity.EstadoRegistro;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RegistroPeliculaRequest(
        @NotNull(message = "El id de usuario es obligatorio")
        Long usuarioId,

        @NotNull(message = "El id de película es obligatorio")
        Long peliculaId,

        @NotNull(message = "El estado es obligatorio (PENDIENTE o VISTA)")
        EstadoRegistro estado,

        @Min(value = 1, message = "La puntuación mínima es 1")
        @Max(value = 5, message = "La puntuación máxima es 5")
        Integer puntuacion,

        @NotNull(message = "El indicador de favorito es obligatorio")
        Boolean favorito,

        @Size(max = 400, message = "La reseña no debe superar los 400 caracteres")
        String resenha
) {
}