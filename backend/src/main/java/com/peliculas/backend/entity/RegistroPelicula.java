package com.peliculas.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.ForeignKey;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "registro_pelicula",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_usuario_pelicula", columnNames = {"usuario_id", "pelicula_id"})
        }
)
public class RegistroPelicula {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "usuario_id", nullable = false, foreignKey = @ForeignKey(name = "fk_registro_usuario"))
    private Usuario usuario;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "pelicula_id", nullable = false, foreignKey = @ForeignKey(name = "fk_registro_pelicula"))
    private Pelicula pelicula;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private EstadoRegistro estado;

    @Column
    private Integer puntuacion;

    @Column(nullable = false)
    private Boolean favorito;

    @Column(length = 400)
    private String resenha;

    @Column(name = "fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;

    protected RegistroPelicula() {
    }

    public RegistroPelicula(Usuario usuario, Pelicula pelicula) {
        this.usuario = usuario;
        this.pelicula = pelicula;
        this.estado = EstadoRegistro.PENDIENTE;
        this.favorito = false;
    }

    @PrePersist
    @PreUpdate
    private void actualizarFecha() {
        this.fechaActualizacion = LocalDateTime.now();
    }

    public void marcarComoVista() {
        if (this.estado == EstadoRegistro.VISTA) {
            throw new IllegalStateException("La película ya está marcada como VISTA");
        }
        this.estado = EstadoRegistro.VISTA;
    }

    public void volverAPendiente() {
        this.estado = EstadoRegistro.PENDIENTE;
        this.favorito = false;
        this.puntuacion = null;
        this.resenha = null;
    }

    public void calificar(Integer puntuacion, String resenha) {
        if (this.estado != EstadoRegistro.VISTA) {
            throw new IllegalStateException("No es posible calificar la película si no fue marcada como VISTA");
        }
        if (puntuacion != null && (puntuacion < 1 || puntuacion > 5)) {
            throw new IllegalArgumentException("La puntuación debe estar entre 1 y 5");
        }
        if (resenha != null && resenha.length() > 400) {
            throw new IllegalArgumentException("La reseña no debe superar los 400 caracteres");
        }
        this.puntuacion = puntuacion;
        this.resenha = resenha;
    }

    public void marcarComoFav() {
        this.favorito = true;
    }

    public void quitarDeFav() {
        this.favorito = false;
    }

    public Long getId() {
        return id;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public Pelicula getPelicula() {
        return pelicula;
    }

    public EstadoRegistro getEstado() {
        return estado;
    }

    public Integer getPuntuacion() {
        return puntuacion;
    }

    public Boolean getFavorito() {
        return favorito;
    }

    public String getResenha() {
        return resenha;
    }

    public LocalDateTime getFechaActualizacion() {
        return fechaActualizacion;
    }
}