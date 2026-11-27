package com.peliculas.backend.controller;

import com.peliculas.backend.dto.PeliculaResponse;
import com.peliculas.backend.dto.RegistroPeliculaRequest;
import com.peliculas.backend.dto.RegistroPeliculaResponse;
import com.peliculas.backend.service.RegistroPeliculaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/registros")
public class RegistroPeliculaController {

    private final RegistroPeliculaService registroService;

    public RegistroPeliculaController(RegistroPeliculaService registroService) {
        this.registroService = registroService;
    }

    @GetMapping
    public ResponseEntity<List<RegistroPeliculaResponse>> listar(
            @RequestParam(required = false) Long usuarioId
    ) {
        return ResponseEntity.ok(registroService.listarTodos(usuarioId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<RegistroPeliculaResponse> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(registroService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<RegistroPeliculaResponse> crear(@Valid @RequestBody RegistroPeliculaRequest request) {
        RegistroPeliculaResponse creado = registroService.crear(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(creado);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RegistroPeliculaResponse> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody RegistroPeliculaRequest request
    ) {
        return ResponseEntity.ok(registroService.actualizar(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        registroService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/recomendaciones")
    public ResponseEntity<List<PeliculaResponse>> recomendar(@RequestParam Long usuarioId) {
        return ResponseEntity.ok(registroService.recomendarParaUsuario(usuarioId));
    }
}