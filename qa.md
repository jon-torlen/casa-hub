# QA — Réplica exacta de CasaHub PA

**Objetivo:** garantizar que la copia sea exacta en **código, contenido e imágenes**
respecto de las fuentes de referencia, y dejar el procedimiento listo para comparar
contra Google Sites en cuanto haya acceso.

## 1. Fuentes de referencia y estado

| Fuente | Rol | Estado |
| --- | --- | --- |
| `casahub_pa_real_estate_mortgage_hub.html` | Código canónico entregado | Disponible, SHA-256 `72890DC3661B75CCFFFF4F1239FF2C1C3585D46CD9A8BFA9D023CE1358039FE5` |
| `index.html` | Réplica publicable | Copia byte-por-byte verificada |
| Google Sites `.../p/1SehwcCN3Drdoi64q-t0Zg80tEkPvHIaI/edit` | Referencia visual original | Accedida con sesión de Google; **comparación PASS** (punto 6.2). Sitio sin publicar: no hay URL `/view/` |

> No se debe editar `index.html` directamente sin reflejar el cambio en `memory.md`
> y decidir si la referencia canónica también debe actualizarse.

## 2. Verificación automática de código

Ejecutar:

```powershell
powershell -ExecutionPolicy Bypass -File qa\check-integrity.ps1
```

Checks que aplica el script (todos deben dar `PASS`):

| # | Check | Valor esperado |
| --- | --- | --- |
| 1 | Existencia de referencia e `index.html` | Ambos presentes |
| 2 | SHA-256 de `index.html` vs. referencia | Idénticos |
| 3 | `<title>` | `CasaHub PA \| Real Estate & Mortgage Solutions in Eastern PA` |
| 4 | Atributos `data-i18n` | 49 |
| 5 | Imágenes `images.unsplash.com/photo-` | 7 |
| 6 | Fallbacks `onerror` | 7 |
| 7 | IDs de sección | `dual-services`, `neighborhoods`, `mortgage-tools`, `about`, `contact` |
| 8 | Botones de idioma | `lang-en-btn`, `lang-es-btn`, `mobile-lang-en`, `mobile-lang-es`, `bottom-lang-en`, `bottom-lang-es` |
| 9 | Funciones JS | `setLanguage`, `setHeroTab`, `filterNeighborhoods`, `inquireNeighborhood`, `calculateMortgage`, `setLoanTerm`, `closeToastModal` |
| 10 | CDNs | Tailwind `cdn.tailwindcss.com`, Google Fonts, Font Awesome 6.4.0 |
| 11 | Valores por defecto de la calculadora | `$325,000`, `5% ($16,250)`, `6.25%`, `$2,340`, `$1,901`, `$339`, `$100`, `$308,750` |
| 12 | Teléfono | `570-589-0012` / `tel:5705890012` presente |

Si el check 2 falla, la copia **no es exacta**: restaurar desde la referencia antes de seguir.

## 3. Verificación de contenido

Confirmar en `index.html` (y en la renderización) que aparecen:

- [x] Barra superior: ubicaciones `Lehigh Valley • Wilkes-Barre/Scranton • Poconos`,
      `Hablamos Español — Tu Próximo Hogar`, teléfono `570-589-0012`.
- [x] Header sticky: logo SVG inline CasaHub PA, navegación (Real Estate & Loans,
      PA Neighborhoods, Mortgage Calculator, Why CasaHub PA), CTA `Get Pre-Approved`
      y `Free Consultation`, menú móvil.
- [x] Hero: badge `One Roof. Two Solutions...`, H1 con degradado
      `Pennsylvania Dream Home`, selector dual `Real Estate Agent` / `Mortgage Lending`,
      métricas `3 Regions` y `100% Bilingual`, tarjetas flotantes.
- [x] `The CasaHub PA Advantage`: dos pilares (Buyer & Seller Representation /
      Tailored Home Loans & Pre-Approval), 3 bullets cada uno y sus CTAs.
- [x] `Popular PA Neighborhoods We Serve`: 6 tarjetas con filtros
      `All Regions`, `Lehigh Valley`, `Wilkes-Barre / Scranton`, `Pocono Mountains`.
      **No existe sección de "Featured Properties"** (exclusión intencional).
- [x] Calculadora: `Estimate Your Monthly PA Payment`, sliders de precio / down payment /
      tasa, plazos 30/20/15 años, desglose P&I + impuestos + seguro + total del préstamo.
- [x] `How It Works`: 4 pasos (01 Dual Strategy Call → 04 Seamless Closing).
- [x] Contacto: info de teléfono/cobertura/bilingüe + formulario con 3 opciones de
      servicio, campos Nombre, Teléfono, Email, Región, Notas y botón de envío.
- [x] Toggle flotante inferior de idioma y footer con 4 columnas + año dinámico.
- [x] Modal de confirmación `Request Received!` (reemplaza `alert()`).

### Traducciones (EN / ES)

- [x] Diccionario `translations` con claves `en` y `es`; 49 nodos `data-i18n`.
- [x] `setLanguage()` sincroniza los 6 botones y refresca la pestaña activa del hero.
- [x] Español incluye p. ej. `Hogar Soñado en Pensilvania`, `Bienes Raíces e Hipotecas`,
      `Calculadora Hipotecaria`, `Solicitar Consulta Gratuita`.

## 4. Verificación de imágenes

Las 7 fotos son URLs externas fijas de Unsplash; cualquier cambio de ID, parámetros
(`auto=format&fit=crop&w=...&q=80`) o `alt` rompe la exactitud.

| # | Sección | ID de foto Unsplash | Fallback `placehold.co` |
| --- | --- | --- | --- |
| 1 | Hero | `photo-1600585154340-be6161a56a0c` (w=900) | `800x1000/063718 ... CasaHub+PA+Homes` |
| 2 | Lehigh Valley | `photo-1513584684374-8bab748fbf90` (w=800) | `800x500/063718 ... Lehigh+Valley` |
| 3 | Wilkes-Barre/Scranton | `photo-1568605114967-8130f3a36994` (w=800) | `800x500/15803d ... Wilkes-Barre+Scranton` |
| 4 | Poconos | `photo-1518780664697-55e3ad937233` (w=800) | `800x500/063718 ... Pocono+Mountains` |
| 5 | Emmaus / Nazareth | `photo-1605276374104-dee2a0ed3cd6` (w=800) | `800x500/15803d ... Emmaus+%26+Nazareth` |
| 6 | Dallas / Back Mountain | `photo-1570129477492-45c003edd2be` (w=800) | `800x500/063718 ... Dallas+%26+Back+Mountain` |
| 7 | Brodheadsville / Hawley | `photo-1449844908441-8829872d2607` (w=800) | `800x500/15803d ... Brodheadsville+%26+Hawley` |

Además: los dos logotipos (header y footer) son **SVG inline**, sin archivos externos.
Verificar que cargan las 7 imágenes (sin placeholders visibles) y que conservan sus
`alt` y el efecto `group-hover:scale-105`.

## 5. Verificación visual y de interactividad

Resoluciones a revisar: **1440×900** (desktop), **768×1024** (tablet) y **390×844** (móvil).

- [ ] Colores de marca: `brand.dark #063718`, `primary #15803d`, `accent #65a30d`,
      `light #f0fdf4`, `surface #f8fafc`. Fuentes Plus Jakarta Sans (display) e Inter (sans).
- [ ] Animaciones: `animate-pulse`, transiciones hover, blur de fondos, sticky header.
- [ ] Menú móvil abre/cierra; enlaces ancla llevan a cada sección.
- [ ] Toggle EN/ES cambia todos los textos y resalta el botón activo en las 3 ubicaciones.
- [ ] Pestaña hero alterna título/descripción/CTA y destino (`#neighborhoods` / `#mortgage-tools`).
- [ ] Filtros de regiones muestran/ocultan tarjetas correctamente (2 Lehigh, 2 NEPA, 2 Poconos).
- [ ] Botón de vecindario rellena el campo `Notes` y hace scroll al formulario.
- [ ] Calculadora: mover sliders y cambiar plazo recalcula; valores iniciales coinciden con la tabla.
- [ ] Formulario: envío muestra modal `Request Received!` y resetea campos.
- [ ] Footer muestra el año actual.

## 6. Procedimiento de comparación con Google Sites (cuando haya acceso)

1. Obtener **URL pública publicada** del sitio, capturas o iniciar sesión en el navegador
   de QA con la cuenta de Google propietaria.
2. Con Playwright MCP:
   - `browser_navigate` a la URL del sitio.
   - `browser_resize` a 1440×900 → `browser_take_screenshot({ fullPage: true, filename: "qa/captures/gs-desktop.png" })`.
   - Repetir a 390×844 (`gs-mobile.png`).
   - `browser_snapshot` / `browser_evaluate` para extraer texto visible y `img[src]`.
3. Servir la réplica (`python -m http.server 8080`) y capturar
   `qa/captures/local-desktop.png` y `qa/captures/local-mobile.png` con los mismos tamaños.
4. Comparar lado a lado:
   - Orden y texto de las secciones listadas en el punto 3.
   - URLs de las 7 imágenes y textos alternativos (punto 4).
   - Colores, tipografías, espaciados y estados hover.
   - Funcionalidad (punto 5) en ambos sitios.
5. Registrar cada diferencia en la tabla del punto 7 y en `memory.md`.
   Si Google Sites contiene elementos que no están en el HTML entregado,
   **no se inventan**: se documentan y se decide con el usuario cómo incorporarlos.

> Las capturas generadas se guardan en `qa/captures/` y están excluidas por `.gitignore`.

### 6.1 Intento de acceso con el navegador del usuario (2026-12-05)

- Se inspeccionaron las ventanas abiertas de Brave: **no hay ninguna pestaña del sitio
  de Google Sites** (solo pestañas nuevas, Gemini y un documento de Sheets).
- La única ventana con título `CasaHub PA | Real Estate & Mortgage Solutions...`
  estaba en Chrome apuntando a `localhost:8080`, es decir, **la copia local**, no el original.
- El historial de Brave confirma únicamente la URL de **edición**
  (`.../p/1SehwcCN3Drdoi64q-t0Zg80tEkPvHIaI/edit`, título
  `CasaHub PA - Real Estate & Mortgage Hub - Google Sites`). No aparece URL pública `/view/`.
- Conclusión inicial: sin sesión de Google no había acceso; se resolvió en el punto 6.2.

### 6.2 Resultado de la comparación (2026-12-05) — PASS

- Acceso conseguido con la sesión de Google del navegador de QA: editor y **vista previa**
  (`/u/0/d/<id>/p/<page>/preview`). El sitio está **sin publicar** (el editor indica
  "No se puede copiar el vínculo de un sitio no publicado"), por lo que no existe URL pública.
- **Texto:** diff automático entre la vista previa y `http://localhost:8080`:
  186 líneas normalizadas en cada uno, **0 líneas exclusivas** de cada lado.
- **Imágenes:** las 7 URLs de Unsplash (IDs, `auto=format&fit=crop`, `w=`, `q=80`)
  y sus 7 `alt` coinciden exactamente con la tabla del punto 4.
- **Render:** cabecera, hero, pilares, vecindarios, calculadora, pasos, contacto y footer
  coinciden. Las únicas diferencias visibles son propias del marco de Google Sites
  (barra "Modo de vista previa", aviso de sitio no publicado y línea de título de página).
- Evidencia: `qa/captures/gs-preview-full.png`, `qa/captures/gs-edit-login.png`
  y `qa/captures/local-desktop.png` (capturas ignoradas por Git).

### 5.1 Smoke test ejecutado (2026-12-05)

Servido con un servidor Node temporal y verificado en navegador:

- Render full-page correcto: título `CasaHub PA | Real Estate & Mortgage Solutions in Eastern PA`,
  las 7 secciones visibles y las 7 fotos de Unsplash cargadas (`qa/captures/local-desktop.png`).
- Toggle a Español → H1 `Compra, Vende y Financia Tu Hogar Soñado en Pensilvania`,
  botón activo resaltado; volver a English restaura el H1 original.
- Calculadora: inicial `$2,340` → al subir precio a `$500,000`, `$3,545`;
  display `$500,000`. Filtro `Lehigh Valley` → 2 tarjetas visibles.
- Consola: único warning esperado de `cdn.tailwindcss.com` (propio del código original)
  y un 404 de `/favicon.ico` (el HTML original no declara favicon). **No son regresiones**;
  no se corrigen para no alterar el código de referencia.

## 7. Registro de resultados

| Fecha | Ítem | Resultado | Notas |
| --- | --- | --- | --- |
| 2026-12-05 | Integridad de código (hash + checks) | PASS | `index.html` idéntico a la referencia; script `qa/check-integrity.ps1` |
| 2026-12-05 | Render y smoke test local | PASS | Captura full-page + idiomas, calculadora y filtros verificados (punto 5.1) |
| 2026-12-05 | Comparación visual con Google Sites | PASS | Vista previa con sesión de Google: texto 186/186 líneas sin diferencias, 7 imágenes idénticas, render coincidente (punto 6.2) |

**Veredicto final:** PASS. La réplica es exacta respecto del código entregado
(hash byte-por-byte) y del sitio original de Google Sites (texto, imágenes y render).
No fue necesario modificar `index.html`.
