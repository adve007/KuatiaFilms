# KuatiaFilms

Aplicación web desacoplada para gestionar películas pendientes y vistas, calificarlas, escribir reseñas, marcar favoritas y recibir recomendaciones personalizadas. El backend está desarrollado con **Spring Boot** y **PostgreSQL**, y el frontend es una SPA construida con **Angular**.

## Requisitos previos

Para ejecutar el proyecto se necesita tener instalado:

* **Java JDK 21** (verificar con `java -version` y `javac -version`)
* **Maven 3.9+** (o el wrapper `./mvnw` incluido en el proyecto)
* **PostgreSQL 18.x**
* **Node.js 24 LTS** y **npm**
* **Git**

> **Nota para Windows:** Si tienes varias versiones de Java instaladas (por ejemplo JDK 17 y JDK 21), asegúrate de que la variable de entorno `JAVA_HOME` apunte a la carpeta raíz del JDK 21 (ej. `C:\Program Files\Java\jdk-21.0.12.1`) y que `%JAVA_HOME%\bin` esté al inicio de `Path` antes de abrir la terminal.

## Stack tecnológico

* **Backend:** Java 21, Spring Boot 4.1.3, Spring Data JPA, Spring Security (JWT + BCrypt), Flyway, Springdoc OpenAPI / Swagger (`2.8.9`)
* **Base de datos:** PostgreSQL 18.x
* **Frontend:** Angular 22.x, TypeScript

## Estructura y arquitectura

* **Persistencia y migraciones (Flyway):** El esquema y los datos iniciales se crean automáticamente al iniciar el backend mediante scripts en `src/main/resources/db/migration`:
  * `V1__crear_esquema_inicial.sql`: tablas `usuario`, `pelicula` y `registro_pelicula` con relaciones 1:N (`usuario` -> `registro_pelicula` y `pelicula` -> `registro_pelicula`) y restricción única por usuario y película (`uk_usuario_pelicula`).
  * `V2__insertar_usuarios_iniciales.sql`: usuarios de prueba con contraseñas cifradas con BCrypt.
  * `V3__insertar_peliculas_iniciales.sql`: catálogo inicial con 250 películas (títulos, códigos IMDb, directores, géneros, duración y año).
* **API REST en capas:** Separación en `controller`, `service`, `repository`, `dto`, `entity` y `exception`. Incluye validación con Bean Validation, códigos de estado HTTP estándar (`200`, `201`, `204`, `400`, `401`, `403`, `404`) y respuestas de error JSON uniformes.
* **Seguridad:** Autenticación stateless con JWT (`Authorization: Bearer <token>`), contraseñas hasheadas con BCrypt, control de acceso por roles (`ADMIN` y `USUARIO`) y CORS restringido al origen del frontend (`http://localhost:4200`).
* **Frontend SPA:** Vistas separadas por funcionalidad (`/login`, `/catalogo`, `/mis-peliculas`, `/pendientes`, `/diario` y `/recomendaciones`), con `authGuard` e interceptor HTTP para adjuntar el token en cada petición.

## Guía de instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/adve007/KuatiaFilms
cd KuatiaFilms
```

### 2. Configurar la base de datos en PostgreSQL

1. Asegúrate de que el servicio de PostgreSQL esté activo.
2. Crea una base de datos llamada `backend` desde `psql` o pgAdmin:

```sql
CREATE DATABASE backend;
```

3. Verifica las credenciales de conexión en `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/${DB_NAME:backend}
spring.datasource.username=${DB_USER:postgres}
spring.datasource.password=${DB_PASSWORD:postgres}
```

No es necesario ejecutar scripts SQL, al arrancar el backend, Flyway aplicará automáticamente `V1`, `V2` y `V3`.

### 3. Ejecutar el backend (Spring Boot)

Entra a la carpeta del backend y levanta la aplicación con Maven Wrapper

- **En Git Bash / Linux / macOS:**

```bash
cd backend
./mvnw spring-boot:run
```

- **En Windows (CMD):**

```cmd
cd backend
mvnw.cmd spring-boot:run
```` 
   

* **API REST:** `http://localhost:8080`
* **Swagger UI:** `http://localhost:8080/swagger-ui/index.html`

### 4. Ejecutar el frontend (Angular)

En otra terminal, entra a la carpeta del frontend, instala las dependencias y levanta el servidor de desarrollo:

```bash
cd frontend
npm install
npm start
```

También puedes usar `npx ng serve`.

* **Aplicación web:** `http://localhost:4200`

## Credenciales de prueba

La migración `V2` crea dos cuentas listas para probar los distintos permisos de la aplicación:

| Rol | Usuario | Contraseña | Permisos principales |
| :--- | :--- | :--- | :--- |
| `ADMIN` | `admin` | `123456` | Gestión completa del catálogo (crear, editar y eliminar películas) + seguimiento personal |
| `USUARIO` | `user1` | `123456` | Explorar catálogo, marcar pendientes/vistas, calificar (1–5), reseñar, marcar favoritas y ver recomendaciones |
