# PLAN DE ACCIÓN — Mahatma Centro Estético

---

## Prompt de contexto para el agente

Eres un desarrollador front-end experto. Debes construir una landing page **completa, minimalista y 100% responsive** para **Mahatma Centro Estético**, un centro de bienestar y estética ubicado en Carrasco, Montevideo (Uruguay), con visitas mensuales a Tacuarembó.

**Stack:** HTML5 · CSS3 · JavaScript vanilla (sin frameworks).

**Referencia visual obligatoria:** `ejemplo/masajebienestarint/` — ese proyecto ya es responsive y define el estilo, estructura de componentes (cards, pop-ups, carrusel, hero con video, navbar hamburger, botón flotante WPP, scroll reveal). Replicar su arquitectura adaptándola a la identidad de Mahatma.

**Colores:**
- Principal: `#FFFFFF`
- Secundario / Accent: `#928777`
- Negro/Texto oscuro: `#1a1a1a`
- Texto claro: `#6a6a6a`
- Fondo suave: `#f9f7f5`

**Tipografías (Google Fonts):**
- `Cormorant Garamond` — títulos y headings
- `Inter` — cuerpo de texto

**Íconos:** Font Awesome 6.5

**Número WhatsApp:** `+598 92 586 449` → URL: `https://wa.me/59892586449`

**Archivos de imagen disponibles en `img/`:**
- `navlogo-removebg-preview.png` → logo navbar
- `logo-removebg-preview (8).png` → logo hero y footer
- `melica.png` → foto equipo
- `valentina.png` → foto equipo
- `video.mp4` → fondo hero

**Archivo de salida:** `index.html`, `styles.css`, `script.js` en la raíz del proyecto.

**Regla absoluta:** No tocar nada dentro de `ejemplo/`.

---

## Fases de desarrollo

### FASE 1 — Estructura base del proyecto
- Crear `index.html` con el scaffold HTML5 completo
- Vincular `styles.css`, `script.js`, Google Fonts, Font Awesome
- Definir metadatos SEO básicos (title, description, viewport, og:image)
- Crear `styles.css` con: reset, variables CSS (`--accent`, `--white`, `--bg`, `--text`, `--radius`, `--nav-height`, `--transition`, `--shadow`), estilos base de body/tipografía/links

---

### FASE 2 — NavBar
- Logo a la izquierda (`navlogo-removebg-preview.png`)
- Links a la derecha: Inicio · Servicios · Nosotros · Reseñas · Contacto
- Hamburger button (3 líneas) para mobile — toggle del menú con animación
- Navbar fija (`position: sticky/fixed`), fondo blanco, sombra suave al hacer scroll
- Active link highlight al hacer scroll entre secciones (IntersectionObserver)

---

### FASE 3 — Hero / Inicio
- Fondo: `video.mp4` con `autoplay muted loop playsinline` + overlay semitransparente en tono `#928777`
- Contenido centrado: logo hero grande, slogan *"Equilibrio y bienestar 🤍"*, línea de ubicación *"Carrasco, Montevideo | Tacuarembó"*
- Botón CTA: *"Hacé tu reserva"* → `https://wa.me/59892586449` (con ícono WhatsApp)
- Animación reveal al cargar

---

### FASE 4 — Sección Servicios: Masajes
- Título de sección: *"Masajes"*
- Grid de cards responsive (3 col desktop → 2 col tablet → 1 col mobile)
- Cada card: ícono Font Awesome + título + descripción corta + texto *"Ver más →"*
- Al hacer click → modal/pop-up con: título, descripción extensa (generada), botón *"Consultar"* → WhatsApp
- Pop-up responsive, texto legible en mobile, cerrar con botón ✕ y click fuera
- Servicios: Terapéuticos · Descontracturantes · Relajantes · Piedras Calientes · Drenaje Linfático · Hawaiano · Deportivo

---

### FASE 5 — Sección Servicios: Otros Servicios + Promo
- Sub-título: *"Otros Servicios"*
- Mismo sistema de cards + pop-up
- Servicios: Depilación Láser · Electrodos · Ventosas · Reflexología · Drenaje Linfático · Cosmetología · Auriculoterapia · Reiki · Registros Akáshicos
- **Promo destacada** al final de la sección:
  - Título: *"Promo Depilación Definitiva"*
  - Texto: *"2 amigas por $4.000 la sesión — Todas las zonas incluidas. Resultados desde las primeras sesiones."*
  - Diseño llamativo: badge/banner con color accent, icono, CTA a WhatsApp
  - Sin fecha de vencimiento

---

### FASE 6 — Sección Nosotros
- Título: *"Mahatma Centro Estético"*
- Texto descriptivo del centro (el provisto + ampliación coherente)
- Fotos del equipo en círculo (border-radius 50%):
  - `valentina.png` → nombre + cargo *(campo para completar luego)*
  - `melica.png` → nombre + cargo *(campo para completar luego)*
- Layout: texto + fotos lado a lado en desktop, apilado en mobile

---

### FASE 7 — Sección Reseñas
- Título: *"Lo que dicen nuestras clientas"* + indicador de 5 estrellas ⭐⭐⭐⭐⭐ + *"21 opiniones en Google"*
- Carrusel automático: 1 reseña visible a la vez (desktop y mobile)
- Avance automático cada ~5 segundos + controles manuales (flechas y/o dots)
- Cada slide: nombre, estrellas, tiempo, texto
- 15 reseñas cargadas
- Responsive: texto sin superposición en mobile, altura dinámica al contenido

---

### FASE 8 — Sección Contacto
- Bloque de datos:
  - 📞 Llamadas: `092 586 449`
  - 💬 WhatsApp: `092 586 449` → link a `https://wa.me/59892586449`
  - 📸 Instagram: `@mahatma_centroestetico` → link externo
  - ✉️ Email: *(espacio reservado para completar)*
  - 📍 Dirección: *Dr. Fructuoso Pittaluga Hijo 6367* → link al mapa de Google
- Horarios en tabla limpia: Lun–Vie 9 a.m.–9 p.m. | Sáb–Dom Cerrado
- Nota sobre Tacuarembó: *"Una semana al mes visitamos Tacuarembó — Consultá disponibilidad"*
- **Mapa embebido** de Google Maps (iframe del lugar)

---

### FASE 9 — Footer
- Izquierda: `logo-removebg-preview (8).png` + slogan
- Centro: resumen de contacto (teléfono, WhatsApp, Instagram, email placeholder)
- Derecha: links de navegación internos (Inicio, Servicios, Nosotros, Reseñas, Contacto)
- Línea inferior: copyright *"© 2026 Mahatma Centro Estético. Todos los derechos reservados."*
- Fondo oscuro o neutro contrastante

---

### FASE 10 — Botón flotante WhatsApp
- Ícono WhatsApp fijo en esquina inferior derecha
- Tooltip *"¡Escribinos!"* al hover
- Pulse animation sutil para llamar la atención
- Siempre visible por encima de otros elementos (z-index alto)

---

### FASE 11 — JavaScript
- **Navbar:** hamburger toggle + cierre al clickar un link + cambio de estilo al hacer scroll
- **Scroll Reveal:** IntersectionObserver para animar entradas de secciones y cards
- **Active nav link:** resaltar sección activa según scroll
- **Service Modals:** abrir/cerrar pop-up con tecla Esc, click fuera y botón ✕; datos de servicios en objeto JS con íconos, títulos, descripciones largas
- **Carrusel de reseñas:** autoplay + pausa al hover + navegación manual + loop infinito

---

### FASE 12 — QA Responsive & Polish final
- Revisar breakpoints: 320px / 480px / 768px / 1024px / 1280px+
- Verificar: márgenes y paddings consistentes en todas las secciones
- Pop-ups: scroll interno si el contenido supera la altura en mobile
- Carrusel: sin overflow ni texto cortado
- Hero video: fallback si no carga
- Imágenes: alt text, object-fit correcto
- Performance: imágenes no bloqueantes, CSS/JS al final o defer
- Validar accesibilidad básica: aria-labels en botones ícono, contraste de colores

---

## Resumen de archivos a generar

| Archivo | Descripción |
|---|---|
| `index.html` | Estructura completa de la landing page |
| `styles.css` | Todos los estilos (variables, reset, componentes, responsive) |
| `script.js` | Toda la lógica interactiva (navbar, modals, carrusel, reveal) |

> Los activos (`img/`) ya están disponibles en el workspace. No se crean archivos dentro de `ejemplo/`.
