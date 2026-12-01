package com.peliculas.backend.dto;

import com.peliculas.backend.entity.RolUsuario;

public record AuthResponse(
        String token,
        String tipo,
        Long usuarioId,
        String nombreUsuario,
        String nombre,
        RolUsuario rol
) {
}