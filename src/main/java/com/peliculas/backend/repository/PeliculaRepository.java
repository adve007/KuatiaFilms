package com.peliculas.backend.repository;

import com.peliculas.backend.entity.Pelicula;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PeliculaRepository extends JpaRepository<Pelicula, Long> {
    Optional<Pelicula> findByCodigoExterno(String codigoExterno);
    List<Pelicula> findByGeneroIgnoreCase(String genero);
    List<Pelicula> findByDirectorIgnoreCase(String director);
}