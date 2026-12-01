package com.peliculas.backend.service;

import com.peliculas.backend.dto.PeliculaResponse;
import com.peliculas.backend.dto.RegistroPeliculaRequest;
import com.peliculas.backend.dto.RegistroPeliculaResponse;
import com.peliculas.backend.entity.EstadoRegistro;
import com.peliculas.backend.entity.Pelicula;
import com.peliculas.backend.entity.RegistroPelicula;
import com.peliculas.backend.entity.Usuario;
import com.peliculas.backend.exception.RecursoNoEncontradoException;
import com.peliculas.backend.exception.ReglaNegocioException;
import com.peliculas.backend.repository.PeliculaRepository;
import com.peliculas.backend.repository.RegistroPeliculaRepository;
import com.peliculas.backend.repository.UsuarioRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
@Transactional
public class RegistroPeliculaService {

    private final RegistroPeliculaRepository registroRepository;
    private final UsuarioRepository usuarioRepository;
    private final PeliculaRepository peliculaRepository;
    private final PeliculaService peliculaService;

    public RegistroPeliculaService(
            RegistroPeliculaRepository registroRepository,
            UsuarioRepository usuarioRepository,
            PeliculaRepository peliculaRepository,
            PeliculaService peliculaService
    ) {
        this.registroRepository = registroRepository;
        this.usuarioRepository = usuarioRepository;
        this.peliculaRepository = peliculaRepository;
        this.peliculaService = peliculaService;
    }

    @Transactional(readOnly = true)
    public List<RegistroPeliculaResponse> listarTodos(Long usuarioId) {
        if (usuarioId != null) {
            validarPropietarioOAdmin(obtenerUsuario(usuarioId));
        }

        List<RegistroPelicula> registros = (usuarioId != null)
                ? registroRepository.findByUsuarioId(usuarioId)
                : registroRepository.findAll();

        return registros.stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public RegistroPeliculaResponse buscarPorId(Long id) {
        RegistroPelicula registro = obtenerEntidadPorId(id);
        validarPropietarioOAdmin(registro.getUsuario());
        return toResponse(registro);
    }

    public RegistroPeliculaResponse crear(RegistroPeliculaRequest request) {
        Usuario usuario = obtenerUsuario(request.usuarioId());
        validarPropietarioOAdmin(usuario);

        Pelicula pelicula = peliculaService.obtenerEntidadPorId(request.peliculaId());

        if (registroRepository.existsByUsuarioIdAndPeliculaId(usuario.getId(), pelicula.getId())) {
            throw new ReglaNegocioException("El usuario ya tiene un registro para esta película");
        }

        String resenhaLimpia = normalizarResenha(request.resenha());
        validarConsistenciaEstadoYCalificacion(request.estado(), request.puntuacion(), resenhaLimpia);

        RegistroPelicula registro = new RegistroPelicula(usuario, pelicula);
        aplicarCambios(registro, request.estado(), request.puntuacion(), request.favorito(), resenhaLimpia);

        return toResponse(registroRepository.save(registro));
    }

    public RegistroPeliculaResponse actualizar(Long id, RegistroPeliculaRequest request) {
        RegistroPelicula registro = obtenerEntidadPorId(id);
        validarPropietarioOAdmin(registro.getUsuario());

        if (!registro.getUsuario().getId().equals(request.usuarioId())
                || !registro.getPelicula().getId().equals(request.peliculaId())) {
            throw new ReglaNegocioException("No se puede cambiar el usuario ni la película de un registro existente");
        }

        String resenhaLimpia = normalizarResenha(request.resenha());
        validarConsistenciaEstadoYCalificacion(request.estado(), request.puntuacion(), resenhaLimpia);

        aplicarCambios(registro, request.estado(), request.puntuacion(), request.favorito(), resenhaLimpia);

        return toResponse(registroRepository.save(registro));
    }

    public void eliminar(Long id) {
        RegistroPelicula registro = obtenerEntidadPorId(id);
        validarPropietarioOAdmin(registro.getUsuario());
        registroRepository.delete(registro);
    }

    @Transactional(readOnly = true)
    public List<PeliculaResponse> recomendarParaUsuario(Long usuarioId) {
        Usuario usuario = obtenerUsuario(usuarioId);
        validarPropietarioOAdmin(usuario);

        List<RegistroPelicula> registrosUsuario = registroRepository.findByUsuarioId(usuarioId);
        Set<Long> idsYaRegistrados = new HashSet<>();
        Set<String> generosPreferidos = new HashSet<>();
        Set<String> directoresPreferidos = new HashSet<>();

        for (RegistroPelicula r : registrosUsuario) {
            Pelicula p = r.getPelicula();
            idsYaRegistrados.add(p.getId());

            boolean esRelevante = r.getEstado() == EstadoRegistro.VISTA
                    || Boolean.TRUE.equals(r.getFavorito())
                    || (r.getPuntuacion() != null && r.getPuntuacion() >= 4);

            if (esRelevante) {
                if (p.getGenero() != null) {
                    for (String g : p.getGenero().split(",")) {
                        if (!g.isBlank()) {
                            generosPreferidos.add(g.trim().toLowerCase(Locale.ROOT));
                        }
                    }
                }
                if (p.getDirector() != null && !p.getDirector().isBlank()) {
                    directoresPreferidos.add(p.getDirector().trim().toLowerCase(Locale.ROOT));
                }
            }
        }

        List<Pelicula> noRegistradas = peliculaRepository.findAll().stream()
                .filter(p -> !idsYaRegistrados.contains(p.getId()))
                .toList();

        List<Pelicula> afines = noRegistradas.stream()
                .filter(p -> {
                    boolean coincideGenero = false;
                    if (p.getGenero() != null) {
                        for (String g : p.getGenero().split(",")) {
                            if (generosPreferidos.contains(g.trim().toLowerCase(Locale.ROOT))) {
                                coincideGenero = true;
                                break;
                            }
                        }
                    }
                    String dir = p.getDirector() != null ? p.getDirector().trim().toLowerCase(Locale.ROOT) : "";
                    boolean coincideDirector = !dir.isEmpty() && directoresPreferidos.contains(dir);
                    return coincideGenero || coincideDirector;
                })
                .toList();

        List<Pelicula> resultado = !afines.isEmpty() ? afines : noRegistradas;

        return resultado.stream()
                .map(peliculaService::toResponse)
                .toList();
    }

    private void validarPropietarioOAdmin(Usuario propietario) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth.getName() == null) {
            return;
        }

        boolean esAdmin = auth.getAuthorities().stream()
                .anyMatch(a -> "ROLE_ADMIN".equals(a.getAuthority()));

        if (!esAdmin && !auth.getName().equals(propietario.getNombreUsuario())) {
            throw new ReglaNegocioException("No tienes permiso para acceder o modificar registros de otro usuario");
        }
    }

    private void validarConsistenciaEstadoYCalificacion(
            EstadoRegistro estado,
            Integer puntuacion,
            String resenhaLimpia
    ) {
        if (estado == EstadoRegistro.PENDIENTE) {
            if (puntuacion != null) {
                throw new ReglaNegocioException("No se puede asignar puntuación a una película PENDIENTE");
            }
            if (resenhaLimpia != null) {
                throw new ReglaNegocioException("No se puede agregar reseña a una película PENDIENTE");
            }
        }
    }

    private void aplicarCambios(
            RegistroPelicula registro,
            EstadoRegistro nuevoEstado,
            Integer puntuacion,
            Boolean favorito,
            String resenhaLimpia
    ) {
        if (nuevoEstado == EstadoRegistro.VISTA && registro.getEstado() != EstadoRegistro.VISTA) {
            registro.marcarComoVista();
        } else if (nuevoEstado == EstadoRegistro.PENDIENTE && registro.getEstado() == EstadoRegistro.VISTA) {
            registro.volverAPendiente();
        }

        if (Boolean.TRUE.equals(favorito)) {
            if (registro.getEstado() != EstadoRegistro.VISTA) {
                throw new ReglaNegocioException("Solo puedes marcar como favorita una película que ya marcaste como VISTA.");
            }
            registro.marcarComoFav();
        } else {
            registro.quitarDeFav();
        }

        if (registro.getEstado() == EstadoRegistro.VISTA
                && (puntuacion != null || resenhaLimpia != null
                || registro.getPuntuacion() != null || registro.getResenha() != null)) {
            registro.calificar(puntuacion, resenhaLimpia);
        }
    }

    private String normalizarResenha(String resenha) {
        if (resenha == null || resenha.isBlank()) {
            return null;
        }
        return resenha.trim();
    }

    private Usuario obtenerUsuario(Long usuarioId) {
        return usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado con id: " + usuarioId));
    }

    private RegistroPelicula obtenerEntidadPorId(Long id) {
        return registroRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Registro de película no encontrado con id: " + id));
    }

    private RegistroPeliculaResponse toResponse(RegistroPelicula r) {
        Usuario u = r.getUsuario();
        Pelicula p = r.getPelicula();
        return new RegistroPeliculaResponse(
                r.getId(),
                u.getId(),
                u.getNombreUsuario(),
                p.getId(),
                p.getTitulo(),
                p.getGenero(),
                p.getDirector(),
                r.getEstado(),
                r.getPuntuacion(),
                r.getFavorito(),
                r.getResenha(),
                r.getFechaActualizacion()
        );
    }
}