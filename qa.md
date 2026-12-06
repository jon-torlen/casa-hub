# QA — Versión dividida de CasaHub PA

**Objetivo:** verificar que la separación en HTML/CSS/JS **no altera el diseño ni la
funcionalidad**, que los datos son ficticios y que el crédito del footer está presente y bien presentado.

## 1. Fuentes y estado

| Fuente | Rol | Estado |
| --- | --- | --- |
| `casahub_pa_real_estate_mortgage_hub.html` | Referencia histórica original | Inmutable, SHA-256 `72890DC3661B75CCFFFF4F1239FF2C1C3585D46CD9A8BFA9D023CE1358039FE5` |
| `index.html` | Sitio actual | Derivado de la referencia con cambios acordados (separación, datos ficticios, crédito) |
| Google Sites | Validado el 2026-12-05 | Coincidencia total con la réplica original antes de estos cambios |

> Los hashes **ya no coinciden por diseño**. El script los muestra como información;
> la exactitud visual/funcional se verifica con los checks restantes y el smoke test.

## 2. Estructura de archivos

```powershell
powershell -ExecutionPolicy Bypass -File qa\check-integrity.ps1
```

Checks automáticos (todos deben dar `PASS`):

- Existen `index.html`, CSS, `app.js`, `tailwind-config.js` y `assets/img/jt.jpg`.
- `index.html` enlaza `assets/css/styles.css`, `assets/js/tailwind-config.js` y `assets/js/app.js`.
- **No queda código JS inline** en el HTML.
- Las 7 funciones JS (`setLanguage`, `setHeroTab`, `filterNeighborhoods`,
  `inquireNeighborhood`, `calculateMortgage`, `setLoanTerm`, `closeToastModal`) están en `app.js`.
- 49 atributos `data-i18n`, 7 fotos de Unsplash, 7 fallbacks `onerror`.
- Secciones `#dual-services`, `#neighborhoods`, `#mortgage-tools`, `#about`, `#contact`.
- 6 botones de idioma y los CDNs originales.
- Valores por defecto de la calculadora: `$325,000`, `5% ($16,250)`, `6.25%`, `$2,340`,
  `$1,901`, `$339`, `$100`, `$308,750`.
- Aviso `Equal Housing Opportunity`.

## 3. Datos ficticios

| Tipo | Antes | Ahora |
| --- | --- | --- |
| Teléfono | `570-589-0012` | `555-010-0199` (`tel:5550100199`) |
| Correo de ejemplo | `you@example.com` | `nombre@ejemplo.com` |
| Regiones | Lehigh Valley / Wilkes-Barre-Scranton / Poconos | Valverde Valley / Harborview–Stonegate / Sierra Azul |
| Ciudades | Bethlehem, Allentown, Easton, Emmaus, Nazareth, Whitehall, Stroudsburg, Dallas, Pittston, Dunmore, Brodheadsville… | Bethalia, Allenton, Eastonia, Emerald, Northgate, Whitestone, Stonebridge, Dalewood, Pine Harbor, Dunmoor, Brookfield… |
| Códigos internos | `data-region="lehigh|nepa|poconos"` | `data-region="valverde|north|sierra"` |

El script confirma que **no aparecen** los nombres reales ni el teléfono antiguo, y que sí aparecen los nuevos.
Se conservan "PA" y "Pennsylvania" como parte de la marca/estado del texto original.

## 4. Imágenes

- Las 7 fotos de Unsplash mantienen **IDs, parámetros y `alt` originales**.
- Nueva 8ª imagen: `assets/img/jt.jpg` (1024×1024) en el crédito, mostrada a **22×22 px**,
  circular y con borde limpio; estilos en `.creator-avatar` / `.creator-credit`.
- El enlace del crédito apunta a `https://jon-torlen.github.io/`
  (`target="_blank"`, `rel="noopener noreferrer"`).
- Texto exacto del crédito: `creado por: Jonathan Toro`.
- Captura de evidencia: `qa/captures/footer-credit.png` (ignorada por Git).

## 5. Verificación visual y funcional (2026-12-06)

- [x] Render sin errores de consola (solo el warning esperado de `cdn.tailwindcss.com`).
- [x] CSS externo aplicado: 5 reglas propias, avatar de 22 px, fuente de 11 px.
- [x] Acentos correctos (`Próximo Hogar`, `Español`).
- [x] Toggle EN/ES funciona y traduce el H1; calculadora `$2,340` → `$3,545` al subir a `$500,000`.
- [x] Filtro `Valverde Valley` muestra 2 tarjetas.
- [x] Footer: crédito centrado, pequeño y legible sobre el fondo verde.

> Nota: el servidor local debe servir `.css` como `text/css` y `.js` como `text/javascript`;
> con MIME incorrecto el navegador ignora los archivos (esto fue un problema del servidor
> temporal de QA, no del proyecto).

## 6. Resultados

| Fecha | Ítem | Resultado | Notas |
| --- | --- | --- | --- |
| 2026-12-05 | Integridad de la réplica original | PASS | Hash idéntico y 35 checks |
| 2026-12-05 | Comparación con Google Sites | PASS | Texto 186/186 líneas sin diferencias, 7 imágenes idénticas |
| 2026-12-06 | División HTML/CSS/JS + datos ficticios + crédito | PASS | Script de QA y smoke test en navegador |

**Veredicto:** PASS. El proyecto actual mantiene el diseño y la funcionalidad de la réplica
validada, con la estructura separada, datos ficticios y crédito solicitados.
