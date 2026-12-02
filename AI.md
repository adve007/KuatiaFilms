# Declaración de Uso de Inteligencia Artificial

## Información del Proyecto

* **Asignatura:** Programación de Aplicaciones en Redes (FP-UNA — 2026)
* **Proyecto:** KuatiaFilms (Aplicación web con API REST en Spring Boot, SPA en Angular y PostgreSQL)
* **Repositorio:** https://github.com/adve007/KuatiaFilms
* **Responsable:** Alejandro Vera

## Herramientas de IA Utilizadas

* **Google Gemini (versión web gratuita — Gemini 3 Flash):** Utilizada como asistente de apoyo para diagnóstico de entorno local, validación de la aplicación en un entorno limpio, redacción y formato del archivo README.md, y verificación de cumplimiento de los requisitos técnicos y criterios de entrega del enunciado.

## Registro de Prompts Utilizados

### Prompt 1

```text
voy a iniciar un proyecto que abarca varios temas de programacion web. No utilizare agente ia, solo este chat. Para tener contexto quiero que primero analices los varios txt que voy a compartir. No realices nada
```

### Prompt 2

```text
estos son los otros
```

### Prompt 3

```text
Node.js: 24 LTS, versión 24.15 o superior (Angular 22 lo exige). El dominio que tengo ideado usar: El dominio elegido es un sistema que permite a un usuario registrar películas que vieron, que pretenden ver, calificar (de 1 a 5 estrellas), marcar como favoritos, y añadir una reseña (opcional), también se podrá recomendar películas según los gustos del usuario (por género, directores, duración). Los atributos de calidad elegido serán Mantenibilidad y Usabilidad. Mantenibilidad para que sea fácil hacer modificaciones y agregar nuevas funcionalidades sin que este tenga problemas con otras funciones, esto haciendo servicios independientes. Usabilidad porque los usuarios deben realizar acciones concretas con facilidad, como registrarse, marcar películas, reseñar. Primero que nada quiero empezar a diseñar las entidades y ver si es viable, quiero que sea minimalista y use todo lo pedido, ya que el proyecto lo hago solo y tengo una semana para terminarlo
```

### Prompt 4

```text
tengo una base de un proyecto en java que ya habia hecho, quiero ver si podra servir reutilizarlo. 1) readme: Descripción del proyecto.Este proyecto implementa una parte del TP1 Integrador,abarcando las Unidades I Fundamentos, II SOA y III Backend.El dominio elegido es un sistema que pretende permitir a un usuario:Registrar películas que vio o pretende ver.Calificar películas.Marcar películas como favoritas.Añadir una reseña opcional.Recibir recomendaciones según sus gustos.Tecnologías usadasJava 17+MavenEclipse IDEOMDb API para obtener datos reales de películasEstructura del proyectotp1_grupo_8/-pom.xml-src/-main/-java-com/fpuna/lckpar/tp1/grupo8/-fundamentos/-ClienteHTTP.java-dominio/-Usuario.java-Pelicula.java-Calificacion.java-EstadoRegistro.java-RegistroPelicula-RegistroPeliculaRepositorio.java-infraestructura/-PeliculaCliente.java-MainInfraestructura.javaCómo ejecutar el proyectoRequisitos previos:Tener instalado JDK 17 o superior.Tener instalado Eclipse IDE con soporte para Maven.Conexión a Internet para consumir la API de OMDb.
```

### Prompt 5

```text
quiero hacer una ruta del desarrollo del proyecto, desde lo mas basico hasta lo mas avanzado, ya que no tengo conocimiento de las herramientas a utilizar. Tambien que cosas debo descargar e instalar. Estoy usando el IDE IntelliJ IDEA, tambien tengo eclipse ide for enterprise java web and developers
```

### Prompt 6

```text
antes de empezar quiero que me digas el rol de cada herramienta y para que servira, desde lo basico hasta lo mas avanzado, para tener nocion de lo que se esta haciendo y seguir una linea, ya que son herramientas que nunca utilice. Tambien creo que no esta en los documentos pero vendria bien usar typescript porque es un estandar, tampoco lo use anteriormente
```

### Prompt 7

```text
ahora empece el proyecto, debo ir haciendo desde 0 para no perdeme nada. descargue vs code y instale la extension de angular sevice, y comprobe tener jdk 21, node, y git en la terminal. Ahora tengo intellij ide, estoy creando un nuevo proyecto y marque spring boot version 4.1.x, y debo seleccionar varias cosas, spring web etc. cuales son necesarias para el proyecto?
```

### Prompt 8

```text
ya cree la base 'backend', en apliaction.propierties le puse el nombre 'backend' porque cine_app no me parece adecuado
```

### Prompt 9

```text
ya verifique las tablas creadas en posgresql, sigamos con el paso de entidades jpa + repositorios (r1), manteniendo limpio y fiel al esquema v1
```

### Prompt 10

```text
ya estan creados los arhivos para service, repository,exception, dto, entity
```

### Prompt 11

```text
ya agregue la dependencia, y al abrir en el navegador me sale una pantalla de login con user y contraseña
```

### Prompt 12

```text
si, prefiero autenticacion con jwt ya que es requisito. Antes de pasar a lo siguiente luego de poner el user y pass en el login obtuve una pagina con esto: {"openapi": "3.1.0","info": {"title": "OpenAPI definition","version": "v0"},"servers": [{"url": "http://localhost:8080","description": "Generated server url"}],"paths": {"/api/registros/{id}": {"get": {"tags": ["registro-pelicula-controller"],"operationId": "obtenerPorId","parameters": [{..}
```

### Prompt 13

```text
ya agregue las dependencia y cree los achivos, tambien actualice properties. En JwtService la parte de import jsonwebtoken sale en rojo, tambien en el pom selen en rojo jsonwebtoken, igualmente compile y me sale lo siguiente
```

### Prompt 14

```text
ejecute en cmd (ng new frontend --style=css --ssr=false --routing=true). ya abri vs code, y abri la en la carpeta: C:\Users\Vera\IdeaProjects\frontend\frontend: aqui estan src, public node_modules etc. En vscode sale frontend-public-src/app(aqui dentro app.css,app.html etc). No entendi lo de verificar la urk base del backend enviroment (donde diste un .ts).
```

### Prompt 15

```text
ya cree los archivos y sus carpetas, no hay ningun error lexico. Podemos continuar
```

### Prompt 16

```text
ya cree los archivos, sigamos con catalogocomponet y registroscomponent
```

### Prompt 17

```text
ya hice los cambios. Pude iniciar sesion con user1, admin con pass password me sale credenciales invalidas
```

### Prompt 18

```text
en la pestaña network peliculas fetch sale 200, y en response '[]', cree el usuario admin2 con pass 123456, ejecute el comando sql y tengo este error: postgres=# UPDATE usuario SET rol = 'ADMIN' WHERE nombre_usuario = 'admin2';ERROR: no existe la relación «usuario»LÍNEA 1: UPDATE usuario SET rol = 'ADMIN' WHERE nombre_usuario = 'adm...^postgres=#, detuve los procesos que corria en vscode e intellij idea, en las terminales, volvi a ejecutar el sql pero tengo el mismo error. Otra cosa. en localhost:8080 todavia seguia mostrando {"timestamp":"2026-11-26T15:41:48.7446589","status":401,"error":"Unauthorized","message":"Autenticación requerida o token inválido","path":"/","detalles":[]}
```

### Prompt 19

```text
cambie a backend en postgres, hice el update, inicie sesion como admin2(ADMIN), al intentar agregar una pelicula se queda en guardando... codigo:tt0103064, titulo: Terminator 2: Judgment Day, director: James Cameron, genero:Acción, Ciencia ficción, duracion min: 137, año:1991. Ahora actualice y ya sale en el catalogo, pero deje varias horas dejando en cargando, creo que deberia guardarse los datos mas rápido
```

### Prompt 20

```text
ahora si al agregar la pelicula ya aparece rapidamente. encontre una serie de errores para resolver todos. 1) en catalogo el desplegable de todos los generos sale generos como fueron guardado en la pelicula, por ejemplo terminator 2 es accion y ciencia ficcion, pero en el desplegable sale 'accion, ciencia ficcion'. Agregue otras dos peliculas con genero 'comedia, drama'y 'crimen, drama' en el deplegable deberia solamente salir un genero, es decir,'crimen', 'drama', 'romance' etc 2)en 'catalogo' al seleccionar pendiente o marcar vista, muestra como que no ocurre nadapero por detras si se marca como pendiente o marcada como vista (si primero marco pendientey luego marcar vista, se queda con la primera seleccionada no importa si vuelvo a seleccionar marcar vista). Una solucion seria que al marcar pendiente o vista en ese momentoel boton cambie y se note el evento, tambien al volver a tocar que se quite, igualmente sise elige pendiente y luego se toca marcar vista se quede con la ultima seleccionada. 3)Al agregar como vista ya asigna una puntUacion actual 3/5, no es obligatorio poner una puntacion, y no deberia mostrar la puntuacion asignada. 4) Cambiar paleta de colores, hay letras blancas y el fondo blanco, que sea con tono oscuro 5) al marcar por ejemplo una pelicula como vista, dejan de aparecer recomendaciones, pero al marcar pendiente si aparecen, excepto la que marque como pendiente
```

### Prompt 21

```text
estoy haciendo ahora los cambios, (del 1 al 5), la parte 1 no tuve problemas, lo del catalogo y los generos por separado, eso ya esta cerrado. Ahora estoy editando los archivos para la parte 2: 2.1 Backend: permitir cambiar entre PENDIENTE y VISTA sin bloquearlo:para el segundo cambio en aplicarCambios() tengo errores en setestado,setpuntuacion, setresenhaCannot resolve method 'setEstado' in 'RegistroPelicula' me dice para crear el metodo para esos 3en registropelicula
```

### Prompt 22

```text
sigamos con el cambio 3. 3)Al agregar como vista ya asigna una puntUacion actual 3/5, no es obligatorio poner unapuntacion, y no deberia mostrar la puntuacion asignada.4) Cambiar paleta de colores, hay letras blancas y el fondo blanco, que sea la mismapaleta de colores de letterboxd, con tono oscuro5) al marcar por ejemplo una pelicula como vista, dejan de aparecer recomendaciones, peroal marcar pendiente si aparecen, excepto la que marque como pendiente
```

### Prompt 23

```text
encontre mas cosas: 6)se esta marcando como favorito peliculas que estan en pendiente, no deberia suceder eso7)en recomendaciones para ti muestra un boton de actualizar, pero al eliminar una pelicula vista que se ecuentra en 'mis seguimientos'estas ya se actualizan automaticamente si tocar el boton actulizar, no se si sea necesario tener ese boton ya quede manera automatica ya se actualizan
```

### Prompt 24

```text
quede aqui: 6.2 Frontend: mostrar el botón Favorito solo cuando r.estado === 'VISTA', quiero que me comparta el fragmento completo de <div class="acciones-rapidas"> solucionado
```

### Prompt 25

```text
tambien para esto: (Opcional: también puedes agregar *ngIf="r.estado === 'VISTA'" al botón Calificar / Reseña para que en películas PENDIENTE solo aparezcan Marcar VISTA y Eliminar).
```

### Prompt 26

```text
ya hice el cambio 'let' sigue en rojo, no se si tendra error al copilar, tambien esta: import { CommonModule } from '@angular/common';import { FormsModule } from '@angular/forms';
```

### Prompt 27

```text
Otro posible cambio: 8) en 'recomendaciones para ti' deberia mostrar el boton de marcar como pendiente o vista?
```

### Prompt 28

```text
otro problema: 9) al reseñar sin puntuacion, no muestra la reseña/opinion, y no muestra en el resumen la puntuacion dada al elegir por ejemplo '4',abajo deberia salir la puntuacion dada y entre comillas (como esta ahora) la reseña dada.Tambien se deberia poder dejar sin puntuacion y hacer la reseña una vez marcada como vista, ya que la reseña es opcional, y dar una puntuacion tambien,pero se puede dejar sin puntuacion y se debe mostrar en el resumen que esta "sin puntuacion", igual que al poner "puntuacion: 4" y al lado la reseña,o no deberia mostrar nada si no se deja la reseña
```

### Prompt 29

```text
encontre otro error: una vez marcada una pelicula como vista y dandole una puntuacion por ejemplo 2, se muestra la puntuacion 2/5,pero al volver a seleccionar del desplegable calificar y poner 'sin puntuacion', sigue apareciendo la puntuacion 2/5
```

### Prompt 30

```text
ya hice el cambio del ultimo if en el back y puse null en la puntuacion marcarvista, eso debia ser null desde el principio, no se por que estaba con el 3 por defecto, ya que no tiene sentido que al marcar como vista y sin elegir la puntuacion ya asigne ese valor. 11)ahora al querer guardar una reseña sin puntuacion, me sale el error 'Ocurrió un error interno inesperado'sigo estos pasos: agrego una pelicula como vista, califico con una reseña sin puntuacion y me sale ese error.Luego eligo una puntucion excluyendo a 'sin puntuacion' agregando o no agreando una reseña, se guarda. Luegointento cambiar nuevamente a sin puntuacion (tocando guardar) y me sale ese error
```

### Prompt 31

```text
segmentar la pagina en:Catalogo, Mis Peliculas, Pendientes, Diario, RecomendacionesCatalogo: esta bien como esta actualmenteMis Peliculas: Que muestren solo las peliculas marcadas como vistas (con la cantidad), como se muestra en la seccion 'mi seguimiento',pero que haya 3 columnas, ya que ocupa mucho espacio (aca se puede agregar filtros para ordenar por calificacion, genero, director, orden alfabetico)de manera descendente o ascendente en las calificaciones y el orden alfabetico.Pendientes: lo mismo que la seccion 'mis peliculas' teniendo los filtros (genero, director, orden alfabetico)Diario: que mueste una columna con todas las filas de peliculas (mes y año, dia, nombre de la pelicula, fecha de la pelicula,calificacion dada (sin la reseña), favorito (si fue marcada como favorito que salga en amarillo como esta en el ovalo pequeño de 'mis peliculas'))Recomendaciones: como se muestra en la parte de abajo de 'mis peliculas'
```

### Prompt 32

```text
warning en la terminal:PS C:\Users\Vera\IdeaProjects\backend> git add .warning: in the working copy of 'src/main/resources/application.properties', LF will be replaced by CRLF the next time Git touches itPS C:\Users\Vera\IdeaProjects\backend>
```

### Prompt 33

```text
Qué revisar o ajustar:o Levantar el backend y comprobar en el navegador que Swagger UI cargue sin errores y muestre los endpoints de /api/auth, /api/peliculas y /api/registros. Verificar cómo enviar el header Authorization: Bearer <token>
```

### Prompt 34

```text
hice la prueba intentando hacer post en /api/peliculas con user1 y tu 403, inicie sesion con admin y quise agregar una pelicula y tuve error 500
```

### Prompt 35

```text
hice la prueba y tuve 201 como respuesta, tambien intente agregar un pelicula con el codigo externo de otro y me sale el error de que no se puede agregar
```

### Prompt 36

```text
actualice catalogo.component.ts, pero todavia no esta implementado la idea que di (con otras rutas), actualmente solo está login, mis-peliculas, catalogo. Para tener lo minimo, y escencial, seria: login, catalogo, mis peliculas, pendientes, recomendaciones y el diario
```

### Prompt 37

```text
cree los nuevos archivos en features/seguimiento y edite app routes.ts
```

### Prompt 38

```text
resolvamos esto antes: 15) en la seccion 'mis-peliculas' en donde dice editar, deberia estar 'calificar/reseñar' y 'marcar como favorito'con un boton en amarillo como estaba anteriormente, y para elegir las calificaciones tendria que estar como antesun desplegable con 'sin puntuacion' y los otros numeros del 1 al 5, que no sea un cuadro donde se deba ingresar,en sintesis que la seccion de editar o poner califiacione sea similar como la version que se estuvo usando16) en la parte superior desaparecio el nombre del usuario y el rol que se usaba17) hacer una limpieza y organizacion de codigo, ya que separe las secciones
```

### Prompt 39

```text
solucionar: 18) el boton favorito debe tener el mismo tipo de boton como pendiente o marcar vista que esta en 'catalogo', y alvolver a tocar se quite el favorito, resumiendo: en mis peliculas debe tener 3 botones abajo, calificar/reseñar, favorito, quitar19)al calificar o reseñar debe mostrarse de manera compacta para editarto, ya que al seleccionar calificar/reseñarel cuadro de texto y calificar esta al final de pagina. Tambien la calificacion y marcar como favorito es muy ancha'calificacion' solo debe mostrar sin puntuacion 1 2 3 4 5 , no '1/5' etc.'favorito' solo debe ser un boton como te dije mas arriba, al marcar como favorito se hace amarillo, mientras no sea favoritoque sea de un color como tiene calificar/reseñar
```

### Prompt 40

```text
solucionar: 19)para editar una pelicula como administrador tambien pasa lo mismo que hace rato, si quiero editar una pelicula que esta abajo,debo subir hasta la cabecera de la pagina para editar los datos. Me gustaria que tenga la misma forma de editarcomo esta en 'mis peliculas', donde se muestra un cuadro emergente 20)en el diario se muestran peliculas marcadas como pendientes, el diario solo debe mostrar los vistos
```

### Prompt 41

```text
sera necesario crear un script v3 de sql para insertar peliculas al iniciar el proyecto en limpio importante que saque los datos de imdb, (codigo, titulo, año etc) y los generos deben seguir el mismo estandar en español. Saca el top 10 mejores peliculas de directores (Steven SpielbergAkira KurosawaStanley KubrickAlfred HitchcockMartin ScorseseFrancis Ford CoppolaIngmar BergmanJohn FordFederico FelliniBilly WilderChristopher NolanAndrei TarkovskyCharlie ChaplinDavid LynchPaul Thomas AndersonJoel & Ethan CoenQuentin TarantinoAgnès VardaSidney LumetHayao MiyazakiDavid LeanSpike LeeJames CameronWong Kar-waiKathryn Bigelow)
```