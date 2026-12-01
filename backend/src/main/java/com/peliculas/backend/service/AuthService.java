package com.peliculas.backend.service;

import com.peliculas.backend.dto.AuthResponse;
import com.peliculas.backend.dto.LoginRequest;
import com.peliculas.backend.dto.RegistroUsuarioRequest;
import com.peliculas.backend.entity.RolUsuario;
import com.peliculas.backend.entity.Usuario;
import com.peliculas.backend.exception.ReglaNegocioException;
import com.peliculas.backend.repository.UsuarioRepository;
import com.peliculas.backend.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            AuthenticationManager authenticationManager,
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {
        this.authenticationManager = authenticationManager;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse login(LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.nombreUsuario().trim(),
                            request.password()
                    )
            );
        } catch (AuthenticationException ex) {
            throw new ReglaNegocioException("Credenciales inválidas");
        }

        Usuario usuario = usuarioRepository.findByNombreUsuario(request.nombreUsuario().trim())
                .or(() -> usuarioRepository.findByEmail(request.nombreUsuario().trim()))
                .orElseThrow(() -> new ReglaNegocioException("Credenciales inválidas"));

        String token = jwtService.generarToken(usuario.getNombreUsuario(), usuario.getRol().name());

        return new AuthResponse(
                token,
                "Bearer",
                usuario.getId(),
                usuario.getNombreUsuario(),
                usuario.getNombre(),
                usuario.getRol()
        );
    }

    @Transactional
    public AuthResponse registrar(RegistroUsuarioRequest request) {
        String usuarioLimpio = request.nombreUsuario().trim();
        String emailLimpio = request.email().trim().toLowerCase();

        if (usuarioRepository.existsByNombreUsuario(usuarioLimpio)) {
            throw new ReglaNegocioException("El nombre de usuario ya está en uso");
        }
        if (usuarioRepository.existsByEmail(emailLimpio)) {
            throw new ReglaNegocioException("El correo electrónico ya está registrado");
        }

        Usuario nuevo = new Usuario(
                request.nombre().trim(),
                usuarioLimpio,
                emailLimpio,
                passwordEncoder.encode(request.password()),
                RolUsuario.USUARIO
        );

        Usuario guardado = usuarioRepository.save(nuevo);
        String token = jwtService.generarToken(guardado.getNombreUsuario(), guardado.getRol().name());

        return new AuthResponse(
                token,
                "Bearer",
                guardado.getId(),
                guardado.getNombreUsuario(),
                guardado.getNombre(),
                guardado.getRol()
        );
    }
}