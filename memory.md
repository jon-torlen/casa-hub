# Memory — CasaHub PA

Registro cronológico de **cambios, decisiones y pendientes** del proyecto.
Es un historial append-only: no se reescriben entradas anteriores; se añade una nueva.

## Convención

- Una entrada por cambio o lote de cambios, con fecha `YYYY-MM-DD`.
- Incluir: qué cambió, por qué, archivos afectados y estado (HECHO / PENDIENTE / BLOQUEADO).
- Si se modifica `index.html`, indicar el hash SHA-256 antes y después.
- Antes de cada push a GitHub: actualizar `memory.md` y ejecutar `qa\check-integrity.ps1`.

---

## 2026-12-05 — Configuración inicial de la réplica y del repositorio

**Estado:** HECHO (con un pendiente de acceso).

### Contexto

- El usuario entregó un sitio de Google Sites
  (`https://sites.google.com/d/1gATKwq1JIguBKGWolItnkajbQQ0OwdT_/p/1SehwcCN3Drdoi64q-t0Zg80tEkPvHIaI/edit`)
  y un archivo de código `casahub_pa_real_estate_mortgage_hub.html` descargado.
- Se verificó que el archivo en `C:\PROYECTOS\LANDINGS\casa-hub` y el de `Downloads`
  son idénticos (mismo SHA-256) y que el código está completo (cierra con `</html>`).
- El enlace de Google Sites redirige a `accounts.google.com` (login). Tampoco está
  disponible de forma anónima la raíz `.../d/<id>/`. **No se pudo inspeccionar el original.**

### Decisiones

- Enfoque **híbrido** elegido por el usuario: usar el HTML entregado como base y preparar
  QA para contrastar con Google Sites cuando se proporcione acceso.
- `casahub_pa_real_estate_mortgage_hub.html` queda como **referencia canónica inmutable**.
- `index.html` es la copia publicable, byte-por-byte de la referencia.
- Se conservan las URLs externas originales (Unsplash, CDNs) para no alterar imágenes ni código.
- No se añaden secciones nuevas: la exclusión de "Featured Properties" era intencional.

### Archivos creados

| Archivo | Contenido |
| --- | --- |
| `index.html` | Copia exacta del código entregado (93,464 bytes, 1,302 líneas). |
| `README.md` | Descripción, ejecución local, QA y pasos para GitHub. |
| `qa.md` | Plan de QA (código, contenido, imágenes, interactividad, comparación futura). |
| `qa/check-integrity.ps1` | Script de verificación automática de integridad. |
| `memory.md` | Este registro. |
| `.gitignore` | Exclusiones de OS/editor/capturas de QA. |

### Verificación

- SHA-256 de referencia e `index.html`:
  `72890DC3661B75CCFFFF4F1239FF2C1C3585D46CD9A8BFA9D023CE1358039FE5`.
- Coincidencia byte-por-byte confirmada con `Get-FileHash`.

### Pendiente / bloqueado

- **BLOQUEADO:** comparar la réplica con el Google Sites original. Se necesita una de estas:
  URL pública publicada, capturas de pantalla del sitio o sesión de Google iniciada.
- Registrar el resultado de esa comparación en `qa.md` (tabla del punto 7) y aquí.

## 2026-12-05 — Verificación local, ajuste de README y commit inicial

**Estado:** HECHO.

- Ejecutado `qa\check-integrity.ps1`: **PASS** en los 35 checks (hash byte-por-byte incluido).
- Render verificado con Playwright sobre servidor Node temporal (`http://localhost:8080`):
  full-page correcto, 7 imágenes cargadas, idiomas EN/ES, calculadora y filtro de regiones
  funcionando. Detalles y captura en `qa.md` (punto 5.1).
- Consola: warning esperado de Tailwind CDN y 404 de `favicon.ico` (ausente en el original).
  No se “corrigen” para no alterar el código de referencia.
- `README.md` ajustado: este equipo no tiene Python; se documenta alternativa con Node
  (`npx.cmd serve .`, ya que `npx.ps1` está bloqueado por la política de ejecución).
- Git: `git init` + commit `8a0759b` con 7 archivos. Rama actual `master`.
- `qa/captures/` queda fuera del repo por `.gitignore`.

## 2026-12-05 — Acceso a Google Sites y publicación en GitHub

**Estado:** GitHub HECHO / comparación con Google Sites BLOQUEADA.

- GitHub: se creó el repo **privado** `jon-torlen/casa-hub` con `gh repo create ... --private
  --source . --remote origin --push`. Remoto `origin` configurado, rama `main` con tracking
  y código subido. `README.md` actualizado con los datos reales del remoto.
- Intento de ver el original en el navegador del usuario:
  - El enlace de edición sigue redirigiendo a login de Google.
  - No hay pestaña de Google Sites abierta en Brave (se enumeraron todas las ventanas).
  - La ventana titulada CasaHub PA estaba en Chrome en `localhost:8080` (copia local).
  - El historial de Brave solo contiene la URL de edición; no hay URL pública `/view/`.
  - Se tomaron capturas de pantalla en `qa/captures/` (ignoradas por Git) como evidencia.
- Conclusión: se mantiene PENDIENTE la comparación visual; docs actualizados (`qa.md`, punto 6.1).

## 2026-12-05 — Comparación final con Google Sites: PASS

**Estado:** HECHO. Proyecto cerrado y sin cambios de código.

- Se accedió al editor y a la vista previa de Google Sites con la sesión de Google
  del navegador de QA (`jodtll@gmail.com`). El sitio está **sin publicar**,
  por lo que no hay URL pública `/view/`.
- Comparación automática: 186 líneas de texto normalizado en Google Sites y 186 en
  la réplica local, **0 diferencias**. Las 7 URLs de Unsplash y sus `alt` son idénticas.
- Render coincidente salvo el marco propio de Google Sites (barra de vista previa,
  aviso de sitio no publicado y título de página).
- `qa.md` actualizado: fuente Google Sites en PASS, punto 6.2 con evidencia y
  veredicto final PASS. `index.html` **no se modificó** (sigue con el hash original).
- Capturas de evidencia en `qa/captures/` (ignoradas por Git).
- Pendientes: **ninguno**. Repo privado `jon-torlen/casa-hub`, rama `main`, todo pusheado.

### Siguiente entrada (plantilla)

```markdown
## YYYY-MM-DD — <título>
**Estado:** HECHO / PENDIENTE / BLOQUEADO
- Cambio: ...
- Archivos: ...
- Hash index.html antes: ...
- Hash index.html después: ...
- QA: PASS / FAIL (detalle) ...
```
