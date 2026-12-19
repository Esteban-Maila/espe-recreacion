# Recreación Multipágina Completa del Sitio Web de la ESPE

Proyecto completo con **cero redirecciones externas (`href` / `action`) hacia la web oficial**: absolutamente todos los menús, submenús, botones, formularios, tarjetas y enlaces del pie de página navegan dentro de las páginas recreadas localmente.

---

## 1. `version-1-replica-completa/` — Sitio Multipágina Completo ("Versión IA" — 37 páginas)
Incluye `index.html` + **36 páginas internas** dentro de `pages/`, compartiendo la barra superior institucional, el encabezado fijo con los **7 megamenús de 3 zonas**, pie de página institucional y los 4 widgets flotantes funcionales (Accesibilidad, Sugerencias, Asistente Virtual CAE y Consentimiento):

- **Portales superiores:** `admision.html`, `postula-ahora.html`, `bibliotecas.html`, `miespe.html`, `alumni.html`, `medios.html`, `ods.html`, `en.html`
- **La Universidad:** `historia.html`, `mision-vision-valores.html`, `estructura-autoridades.html`, `departamentos.html` (los 10 departamentos), `gestion-estrategica.html`, `calidad-acreditaciones.html`
- **Sedes y Experiencia 360º:** `matriz-sangolqui.html`, `sede-latacunga.html`, `sede-santo-domingo.html`, `tour-360.html` (visor panorámico interactivo)
- **Oferta Académica:** `hub-carreras.html` (explorador filtrable en vivo), `carrera-detalle.html` (fichas dinámicas por carrera), `posgrados.html`, `formacion-dual.html`, `educacion-continua.html`
- **Investigación y Vinculación:** `investigacion.html`, `centros-investigacion.html`, `grupos-proyectos.html`, `produccion-cientifica.html`, `vinculacion.html`
- **Vida Universitaria, Noticias, Gestión y Recursos:** `vida-universitaria.html`, `hub-noticias.html`, `hub-eventos.html`, `transparencia.html`, `contactos-soporte.html`, `sugerencias.html`, `mapa-politicas.html`, `resultados.html` (buscador global del sitio)

---

## 2. `version-2-basica-html-css/` — Sitio Multipágina Limpio Solo HTML + CSS (14 páginas)
Elaborado **100 % con HTML5 semántico y CSS3 puro** (`estilos.css`, **cero etiquetas `<script>` y cero JavaScript**), ideal para sustentar y explicar fácilmente:

- `index.html` — Inicio
- `universidad.html` — Historia, Misión/Visión, Autoridades y Departamentos
- `sedes.html` — Matriz Sangolquí, Latacunga, Santo Domingo y galería Tour 360º
- `carreras.html` — Grado, Posgrados, Formación Dual, Educación Continua e Idiomas
- `admision.html` — Fases de Admisión y formulario HTML puro de Postulación (con confirmación CSS `:target`)
- `investigacion.html` — Centros (CENCINAT, CIAM, CIMSE), Grupos, Proyectos y Revistas
- `vinculacion.html` — Programas Sociales, Emprendimiento y Transferencia
- `vida-universitaria.html` — Becas, Salud, Calendario, Clubes y Red Alumni
- `biblioteca.html` — Catálogo, Repositorio y Bases Científicas
- `miespe.html` — Portal de acceso Mi ESPE en HTML y CSS puro
- `noticias-eventos.html` — Noticias desarrolladas, Eventos y Medios
- `transparencia.html` — LOTAIP, Normativa, NAF y Privacidad
- `contactos.html` — Directorio, Soporte UTIC, Preguntas Frecuentes (`<details>`) y Mapa del Sitio
- `index-en.html` — Versión en Inglés
