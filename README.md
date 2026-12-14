# IPE 2 · Mis tareas

Web sencilla (HTML, CSS y JavaScript, sin instalar nada) para publicar las tareas de IPE 2.

## Abrirla en localhost

Abre una terminal dentro de esta carpeta y ejecuta **uno** de estos comandos:

```bash
# Si tienes Python (Mac y Linux lo traen; en Windows usa "py" o "python")
python3 -m http.server 8000

# O si tienes Node.js
npx serve .
```

Después abre en el navegador: **http://localhost:8000** (con `npx serve` es http://localhost:3000).
Para pararlo, pulsa `Ctrl + C` en la terminal.

También funciona con doble clic en `index.html`, pero con localhost se ve igual que en internet.

## Añadir una tarea nueva

1. Abre `tareas.js`.
2. Copia el bloque `{ ... }` de la tarea de ejemplo, pégalo detrás (con una coma entre bloques) y cambia los datos.
3. Si hay un PDF u otro archivo, guárdalo en la carpeta `tareas/` y ponlo en `archivos`, por ejemplo:
   `archivos: [{ nombre: "Tarea 1 (PDF)", ruta: "tareas/tarea-01.pdf" }]`
4. Recarga la página.

Cuando tengas la primera tarea de verdad, borra la de ejemplo.

## Archivos

- `index.html` la página
- `styles.css` el diseño
- `tareas.js` la lista de tareas (lo único que hay que tocar normalmente)
- `app.js` el código que pinta las tarjetas, el buscador y el detalle
- `tareas/` los archivos que se descargan
