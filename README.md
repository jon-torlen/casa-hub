# CasaHub PA — Landing inmobiliaria e hipotecaria bilingüe

[![GitHub Pages](https://img.shields.io/badge/demo-en%20vivo-2ea44f)](https://jon-torlen.github.io/casa-hub/)

Landing de una sola página para presentar servicios de **bienes raíces** y **financiamiento hipotecario** en el este de Pensilvania. Diseño moderno en verde, navegación clara y experiencia completa en **inglés y español**.

> Proyecto de demostración: teléfono, correo y localidades son **ficticios**.

**Demo en vivo:** https://jon-torlen.github.io/casa-hub/

## Capturas del sitio

### Inicio — hero bilingüe

![Hero de CasaHub PA con selector de servicios](docs/screenshots/hero.png)

### Servicios — representación e hipotecas

![Sección de servicios con los dos pilares](docs/screenshots/servicios.png)

### Vecindarios — guías por región

![Tarjetas de vecindarios con filtros por región](docs/screenshots/vecindarios.png)

### Calculadora hipotecaria

![Calculadora interactiva de pago mensual](docs/screenshots/calculadora.png)

### Formulario de consulta

![Formulario de contacto y consulta gratuita](docs/screenshots/contacto.png)

### Diseño responsive

![Vista móvil del sitio](docs/screenshots/movil.png)

*Capturas de escritorio a 1280 × 720 px y vista móvil a 390 × 844 px.*

## ¿Para quién va dirigida?

- **Agentes inmobiliarios** que quieren explicar su trabajo y captar contactos sin un sitio complejo.
- **Prestamistas hipotecarios / loan officers** que necesitan mostrar programas (FHA, VA, Convencional) y generar pre-aprobaciones.
- **Compradores y vendedores hispanos** que buscan información clara en su idioma.
- **Compradores primerizos** que necesitan entender pagos mensuales, enganche y plazos antes de decidir.
- **Inversionistas y personas en reubicación** que comparan regiones y comunidades.
- **Equipos de marketing** que buscan una plantilla reutilizable para otros mercados o marcas.

## Potencial

- Captar leads desde una sola página con formulario y teléfono clicable.
- Explicar dos líneas de negocio (agentado + hipotecas) sin saturar al visitante.
- Reducir la fricción del primer contacto: el visitante llega con un pago estimado y una región de interés.
- Adaptarse a otras marcas o mercados cambiando colores, textos y localidades.
- Servir como pieza de portafolio demostrando HTML/CSS/JS sin frameworks ni backend.

## Funcionalidades

- **Idioma EN/ES** sincronizado en tres lugares: barra superior, menú móvil y botón flotante (49 textos traducidos).
- **Hero** con selector interactivo *Real Estate Agent* / *Mortgage Lending* que cambia el mensaje y el destino del CTA.
- **Servicios** en dos pilares con beneficios y llamadas a la acción.
- **Vecindarios**: 6 tarjetas con filtros por región (Valverde Valley, Harborview–Stonegate, Sierra Azul).
- **Calculadora hipotecaria**: precio, enganche, tasa y plazos de 30/20/15 años; desglose de capital e intereses, impuestos, seguro, total mensual y monto del préstamo.
- **Proceso** en 4 pasos, desde la llamada inicial hasta el cierre.
- **Formulario de consulta** con validación nativa, selección de servicio y modal de confirmación.
- **Navegación sticky**, menú móvil, diseño responsive y footer con crédito al autor.

## Tecnología

| Capa | Tecnología |
| --- | --- |
| Estructura | HTML5 semántico, sin frameworks |
| Estilos | Tailwind CSS (Play CDN) + configuración de marca y CSS propio |
| Interactividad | JavaScript vanilla (sin librerías) |
| Tipografía | Inter y Plus Jakarta Sans (Google Fonts) |
| Iconografía | Font Awesome 6.4 |
| Imágenes | Unsplash (7 fotos) y avatar local del crédito |
| Despliegue | GitHub Pages (archivos estáticos, sin build) |

No hay backend: el formulario confirma localmente y no envía datos.

## Estructura del proyecto

```text
index.html                    Punto de entrada (solo HTML)
assets/css/styles.css         Estilos propios
assets/js/tailwind-config.js  Colores y fuentes de la marca
assets/js/app.js              Traducciones, filtros, calculadora y formulario
assets/img/jt.jpg             Imagen del crédito
qa.md, qa/check-integrity.ps1 Verificación de estructura y contenido
memory.md                     Registro de cambios
```

## Ejecutar en local

```powershell
python -m http.server 8080      # si Python está instalado
npx.cmd serve .                 # alternativa con Node
# abrir http://localhost:8080
```

Se necesita conexión a internet para los CDNs y las imágenes externas. Servir por HTTP
(no abrir con `file://`) para que carguen correctamente CSS y JS.

## Datos de contacto (ficticios)

Teléfono `555-010-0199` · Correo `nombre@ejemplo.com`.

## Crédito

Creado por **Jonathan Toro** — https://jon-torlen.github.io/
