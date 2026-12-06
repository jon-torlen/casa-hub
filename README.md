# CasaHub PA — Sitio dividido (HTML / CSS / JS)

Versión del landing CasaHub PA con el **mismo diseño y funcionalidad** que la réplica original,
reorganizada en archivos separados y con **datos ficticios** + crédito del autor.

## Estado actual

- **`index.html`**: HTML semántico; ya no contiene CSS ni JavaScript inline.
- **`assets/css/styles.css`**: estilos personalizados (incluye el crédito del footer).
- **`assets/js/tailwind-config.js`**: configuración de marca de Tailwind (colores y fuentes).
- **`assets/js/app.js`**: toda la interactividad (idiomas, calculadora, filtros, formulario).
- **`assets/img/jt.jpg`**: avatar del crédito.
- **`casahub_pa_real_estate_mortgage_hub.html`**: referencia histórica original (inmutable).
- Datos ficticios: teléfono `555-010-0199`, correo `nombre@ejemplo.com` y nombres de
  regiones/ciudades inventados (Valverde Valley, Harborview/Stonegate, Sierra Azul, etc.).
- Crédito en el footer: `creado por: Jonathan Toro` → https://jon-torlen.github.io/

## Estructura

| Archivo | Uso |
| --- | --- |
| `index.html` | Punto de entrada; solo HTML + enlaces a CSS/JS. |
| `assets/css/styles.css` | Estilos propios (scroll suave y crédito del autor). |
| `assets/js/tailwind-config.js` | Config de Tailwind (debe cargar después del CDN). |
| `assets/js/app.js` | Lógica de la página. |
| `assets/img/jt.jpg` | Imagen pequeña del crédito (22×22 px en pantalla). |
| `casahub_pa_real_estate_mortgage_hub.html` | Copia original del código entregado (referencia histórica). |
| `qa.md` / `qa/check-integrity.ps1` | Plan y script de QA. |
| `memory.md` | Registro cronológico de cambios. |

## Ver en local

Se necesita internet para los CDNs (Tailwind, Google Fonts, Font Awesome) y las fotos de Unsplash.

```powershell
python -m http.server 8080      # si Python está instalado
npx.cmd serve .                 # alternativa con Node
# abrir http://localhost:8080
```

> Importante: servir por HTTP (no abrir con `file://`) para que se carguen CSS/JS externos.

## QA

```powershell
powershell -ExecutionPolicy Bypass -File qa\check-integrity.ps1
```

El checklist completo está en [`qa.md`](qa.md). El script verifica estructura, datos ficticios,
crédito, secciones, textos y funciones; los hashes se muestran como información, no como fallo.

## GitHub

Repositorio privado: **https://github.com/jon-torlen/casa-hub**, rama `main`, remoto `origin`.

```powershell
git add .
git commit -m "Descripcion del cambio"
git push
```

Antes de cada push: ejecutar el QA y añadir una entrada a `memory.md`.

## Contacto ficticio

Teléfono `555-010-0199`, correo de ejemplo `nombre@ejemplo.com`. No son datos reales.
