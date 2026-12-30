# 💌 Para mi persona favorita

Sitio web estático de amor: fotos, cartas, música, una rosa animada y un mapa estelar. Hecho solo con **HTML, CSS y JavaScript**, sin frameworks ni paso de compilación.

🔗 **Sitio publicado:** https://carsama2407-hash.github.io/

## ✨ Páginas

| Página | Qué contiene |
| --- | --- |
| `index.html` | Página principal: título, carrusel de fotos, carta, reproductor de música y botones a las demás secciones. |
| `carta.html` | Carta por los 6 meses y modal «Nuestra Estrella» con mapa estelar, estrellas animadas y cinta de polaroids. |
| `rosa.html` | Rosa animada en CSS puro con mensaje final. |
| `arbol.html` | **Árbol de bienvenida al 2027** (pensado para celular): portada con árbol animado y, al hacer scroll, una línea de tiempo de raíces de enero a diciembre de 2026 (foto + frase por mes) que termina con «Te amé, te amo y te amaré siempre, mi princesa». |

## 🗂️ Estructura

```
.
├── index.html          # Página principal
├── carta.html          # Carta de 6 meses + mapa estelar
├── rosa.html           # Rosa animada
├── arbol.html          # Árbol 2027 + raíces (línea de tiempo ene–dic 2026)
├── css/
│   ├── style.css       # Estilos de la página principal
│   ├── carta.css       # Estilos de la carta y el modal estelar
│   ├── rosa.css        # Estilos de la rosa
│   └── arbol.css       # Estilos del árbol y las raíces
├── js/
│   ├── script.js       # Corazones, carrusel y reproductor
│   ├── carta.js        # Modal y estrellas fugaces
│   └── arbol.js        # Estrellas, pétalos, revelado y avance de la raíz
├── img/                # Fotos (imagen1-6.jpeg) y mapa_estelar.png
├── audio/              # cancion1.mp3
├── .nojekyll           # Evita que GitHub Pages procese el sitio con Jekyll
└── README.md
```

Todas las rutas son **relativas** (`./img/...`, `css/...`, `index.html`), así que el sitio funciona igual en la raíz de `usuario.github.io` o dentro de cualquier subcarpeta.

## 🚀 Publicarlo en GitHub Pages

1. Crea en GitHub el repositorio **`carsama2407-hash.github.io`** (público).
2. Desde esta carpeta sube todo el contenido:

   ```bash
   git init
   git add .
   git commit -m "Sitio estático para mi persona favorita"
   git branch -M main
   git remote add origin https://github.com/carsama2407-hash/carsama2407-hash.github.io.git
   git push -u origin main
   ```

   > También puedes subir los archivos desde la web de GitHub (**Add file → Upload files**).

3. En el repositorio entra a **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` y carpeta `/ (root)`
   - **Save**
4. En 1–2 minutos el sitio queda disponible en **https://carsama2407-hash.github.io/**.

## 🧪 Ver en local

- Abre `index.html` directamente en el navegador, o
- Levanta un servidor sencillo:

  ```bash
  python -m http.server 8000
  ```

  y entra a http://localhost:8000

## 📝 Notas

- **100 % estático:** no hay backend, base de datos ni instalación de dependencias.
- **Recursos externos:** Google Fonts y la textura de papel (`transparenttextures.com`). Si no hay internet, la página sigue funcionando con las fuentes de respaldo del sistema.
- **Audio:** `audio/cancion1.mp3` (~8 MB) se carga con `preload="metadata"`, es decir, solo los metadatos hasta que se pulsa reproducir.
- **Reproductor:** solo hay una canción; los botones ⏮ y ⏭ reinician la pista y 🔁 activa/desactiva la repetición.
- **Contenido temporal en `arbol.html`:** las fotos de los meses reutilizan `img/imagen1-6.jpeg` (dos veces cada una) y las frases son de ejemplo. Para personalizarlo, edita cada `<li class="month">` en `arbol.html`: cambia el `src` de la imagen y el texto de `.month-phrase`.
- **Privacidad:** el repositorio de GitHub Pages es público, así que las fotos, los nombres y la ubicación son visibles para cualquiera que tenga el enlace.
