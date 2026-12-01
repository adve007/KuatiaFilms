package com.peliculas.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PeliculaRequest(
        @Size(max = 50, message = "El código externo no debe superar 50 caracteres")
        String codigoExterno,

        @NotBlank(message = "El título es obligatorio")
        @Size(max = 200, message = "El título no debe superar 200 caracteres")
        String titulo,

        @NotBlank(message = "El director es obligatorio")
        @Size(max = 150, message = "El director no debe superar 150 caracteres")
        String director,

        @NotBlank(message = "El género es obligatorio")
        @Size(max = 100, message = "El género no debe superar 100 caracteres")
        String genero,

        @NotNull(message = "La duración es obligatoria")
        @Min(value = 1, message = "La duración debe ser mayor a 0 minutos")
        Integer duracionMin,

        @NotNull(message = "El año es obligatorio")
        @Min(value = 1888, message = "El año debe ser igual o mayor a 1888")
        Integer anho
) {
}