# Portafolio Web v1 (Apps · Juegos · Arte 3D)

Primera versión funcional de tu portafolio web con estética dark cyber-glassmorphism, visor 3D interactivo sin dependencias externas y bóveda centralizada para tus enlaces descargables (Google Drive, Itch.io, GitHub, ArtStation).

## Orden de secciones
1. **Hero interactivo:** Presentación en 10 segundos, métricas clave, JSON tipo terminal y núcleo 3D interactivo (arrastrable + modo wireframe/sólido).
2. **01 · Aplicaciones & Herramientas (`#apps`) + App Lab:** Tu prioridad principal, con demos, descarga y micro-utilidades.
3. **02 · Juegos & Prototipos (`#juegos`):** Builds en WebGL / Windows, rol técnico y enlaces a Itch.io o Drive.
4. **03 · Arte 3D (`#tres-d`):** Filtrable por **Entornos**, **Personajes** y **Piezas / Props**, con modal de inspección 3D interactiva.
5. **Bóveda de Descargas (`#recursos`):** Tabla buscable y filtrable para centralizar todos tus recursos externos.
6. **Skills, Sobre mí y Contacto:** Con botón de copiar correo y terminal `$ ping`.

## Cómo personalizarlo en 5 minutos
1. Abre `data/portfolio-data.js`.
2. Cambia `profile` (tu nombre, alias, bio, correo y redes).
3. En `apps`, `games`, `threeD` y `resources`, pega tus enlaces reales de **Google Drive**, **Itch.io**, **GitHub** o **ArtStation**.
4. Para reemplazar las vistas previas de ejemplo por tus capturas o renders reales:
   - Crea una carpeta `assets/` dentro del proyecto.
   - Guarda imágenes ligeras (`.webp` o `.jpg`) o videos cortos (`.mp4` / `.webm`).

## Cómo probarlo en tu PC y subirlo gratis
* **Local:** Abre `index.html` con Live Server en VS Code o corre `python -m http.server 8080`.
* **Publicarlo gratis:** Arrastra toda esta carpeta a [Netlify Drop](https://app.netlify.com/drop) o súbela a un repositorio de GitHub con GitHub Pages.
