package com.peliculas.backend.service;

import com.peliculas.backend.dto.PeliculaRequest;
import com.peliculas.backend.dto.PeliculaResponse;
import com.peliculas.backend.entity.Pelicula;
import com.peliculas.backend.exception.RecursoNoEncontradoException;
import com.peliculas.backend.exception.ReglaNegocioException;
import com.peliculas.backend.repository.PeliculaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class PeliculaService {

    private final PeliculaRepository peliculaRepository;

    public PeliculaService(PeliculaRepository peliculaRepository) {
        this.peliculaRepository = peliculaRepository;
    }

    @Transactional(readOnly = true)
    public List<PeliculaResponse> listarTodas() {
        return peliculaRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public PeliculaResponse buscarPorId(Long id) {
        Pelicula pelicula = obtenerEntidadPorId(id);
        return toResponse(pelicula);
    }

    public PeliculaResponse crear(PeliculaRequest request) {
        String codigoLimpio = normalizarOpcional(request.codigoExterno());
        if (codigoLimpio != null && peliculaRepository.findByCodigoExterno(codigoLimpio).isPresent()) {
            throw new ReglaNegocioException("Ya existe una película con ese código externo");
        }

        Pelicula pelicula = new Pelicula(
                codigoLimpio,
                request.titulo().trim(),
                request.director().trim(),
                request.genero().trim(),
                request.duracionMin(),
                request.anho()
        );

        Pelicula guardada = peliculaRepository.save(pelicula);
        return toResponse(guardada);
    }

    public PeliculaResponse actualizar(Long id, PeliculaRequest request) {
        Pelicula pelicula = obtenerEntidadPorId(id);
        String codigoLimpio = normalizarOpcional(request.codigoExterno());

        if (codigoLimpio != null) {
            peliculaRepository.findByCodigoExterno(codigoLimpio)
                    .filter(existente -> !existente.getId().equals(id))
                    .ifPresent(existente -> {
                        throw new ReglaNegocioException("Ya existe otra película con ese código externo");
                    });
        }

        pelicula.setCodigoExterno(codigoLimpio);
        pelicula.setTitulo(request.titulo().trim());
        pelicula.setDirector(request.director().trim());
        pelicula.setGenero(request.genero().trim());
        pelicula.setDuracionMin(request.duracionMin());
        pelicula.setAnho(request.anho());

        return toResponse(peliculaRepository.save(pelicula));
    }

    public void eliminar(Long id) {
        Pelicula pelicula = obtenerEntidadPorId(id);
        peliculaRepository.delete(pelicula);
    }

    public Pelicula obtenerEntidadPorId(Long id) {
        return peliculaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Película no encontrada con id: " + id));
    }

    private String normalizarOpcional(String valor) {
        if (valor == null || valor.isBlank()) {
            return null;
        }
        return valor.trim();
    }

    public PeliculaResponse toResponse(Pelicula pelicula) {
        return new PeliculaResponse(
                pelicula.getId(),
                pelicula.getCodigoExterno(),
                pelicula.getTitulo(),
                pelicula.getDirector(),
                pelicula.getGenero(),
                pelicula.getDuracionMin(),
                pelicula.getAnho()
        );
    }
}