package com.peliculas.backend.repository;

import com.peliculas.backend.entity.RegistroPelicula;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RegistroPeliculaRepository extends JpaRepository<RegistroPelicula, Long> {
    List<RegistroPelicula> findByUsuarioId(Long usuarioId);
    Optional<RegistroPelicula> findByUsuarioIdAndPeliculaId(Long usuarioId, Long peliculaId);
    boolean existsByUsuarioIdAndPeliculaId(Long usuarioId, Long peliculaId);
}