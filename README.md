# Mi cuaderno de la asamblea 2026-2027

App web instalable (PWA) que funciona sin internet. Incluye campos editables, checklist
que funcionan, 20 círculos de bautismo, espacio para dibujar y meta personal.
Todo se guarda automáticamente en el dispositivo (localStorage).

## Publicar en GitHub Pages
1. Crea un repositorio público en https://github.com/new (ej. `mi-cuaderno-asamblea`).
2. Sube TODO el contenido de esta carpeta (no la carpeta en sí) a la raíz del repositorio.
3. Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / `(root)` → Save.
4. Espera 1-2 minutos: la app queda en `https://TU-USUARIO.github.io/mi-cuaderno-asamblea/`.
5. Ábrela en el teléfono/tablet → menú del navegador → "Instalar app" / "Agregar a pantalla de inicio".

## Archivos
index.html · styles.css · app.js · sw.js · manifest.webmanifest · .nojekyll
img/ (fotos) · fonts/ (Poppins) · icons/ (iconos)

## Actualizar la app
Si cambias archivos, edita `VERSION` en `sw.js` (ej. `cuaderno-v2`) para que los dispositivos descarguen la nueva versión.
