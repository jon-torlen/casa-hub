# CasaHub PA — Réplica del sitio

Réplica estática de la landing **CasaHub PA | Real Estate & Mortgage Solutions in Eastern PA**
(bienes raíces + hipotecas en el este de Pensilvania: Lehigh Valley, Wilkes-Barre/Scranton y Poconos).

## Estado actual

- **Fuente de verdad:** `casahub_pa_real_estate_mortgage_hub.html` (código entregado por el usuario).
- **`index.html`:** copia byte-por-byte de esa fuente (SHA-256 `72890DC3661B75CCFFFF4F1239FF2C1C3585D46CD9A8BFA9D023CE1358039FE5`).
- El enlace de edición de Google Sites (`.../p/1SehwcCN3Drdoi64q-t0Zg80tEkPvHIaI/edit`)
  **requiere inicio de sesión de Google** y no fue posible inspeccionarlo de forma anónima.
- Approach acordado (**híbrido**): construir la réplica desde el HTML entregado y dejar el QA
  preparado para contrastar con Google Sites en cuanto se facilite acceso (URL pública,
  capturas o sesión iniciada).
- Todo cambio, decisión o pendiente se registra en [`memory.md`](memory.md).

## Estructura del repositorio

| Archivo | Uso |
| --- | --- |
| `index.html` | Sitio publicable (entry point). No editar sin actualizar la referencia. |
| `casahub_pa_real_estate_mortgage_hub.html` | Copia canónica e inmutable del código entregado. |
| `qa.md` | Plan de QA: código, contenido, imágenes, interactividad y comparación con Google Sites. |
| `qa/check-integrity.ps1` | Verificación automática de integridad (hash, textos, imágenes, funciones). |
| `memory.md` | Registro cronológico de cambios y decisiones (append-only). |
| `.gitignore` | Exclusiones para el repositorio. |

## Ver en local

La página es un único HTML estático. Requiere conexión a internet para los CDNs
(Tailwind, Google Fonts, Font Awesome) y las imágenes de Unsplash.

```powershell
# Opción 1: servidor local con Python (si está instalado)
python -m http.server 8080

# Opción 2: servidor local con Node (sin instalar paquetes)
npx.cmd serve .

# Opción 3: abrir index.html directamente en el navegador
# En todos los casos: http://localhost:8080
```

> En este equipo no hay Python; se validó con un servidor Node temporal fuera del repo.

## QA

```powershell
powershell -ExecutionPolicy Bypass -File qa\check-integrity.ps1
```

El checklist completo y el procedimiento de comparación con Google Sites están en [`qa.md`](qa.md).

## Subir a GitHub

El repositorio local ya está inicializado (`git init`) con un commit inicial.

```powershell
git remote add origin https://github.com/<TU-USUARIO>/casa-hub.git
git branch -M main
git push -u origin main
```

Si el repo remoto se crea con README/licencia, usar `git pull --rebase origin main` antes de pushear.
Antes de cada push: ejecutar el QA y añadir una entrada a `memory.md`.

## Contacto y datos del negocio

- Teléfono: **570-589-0012** (`tel:5705890012`).
- Idiomas: inglés / español (toggle en 3 ubicaciones).
- Regiones: Lehigh Valley, Wilkes-Barre/Scranton, Poconos.
- Sin backend: el formulario muestra un modal de confirmación local (no envía datos).
